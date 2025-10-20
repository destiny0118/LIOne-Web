<template>
    <div>
        <!-- Action / Limit 选择区 -->
        <div style="margin-bottom: 10px; display: flex; gap: 10px;">
            <!-- Action 选择 -->
            <div>
                <el-popover placement="bottom-start" width="auto" trigger="click" :visible.sync="panelVisibleActions"
                    popper-class="action-cascader-popover">
                    <el-cascader-panel v-model="selectedActionsTemp" :options="cascadeOptions" :props="cascaderProps"
                        class="action-cascader-panel" />
                    <div style="text-align: right; margin-top: 10px;">
                        <el-button size="small" @click="panelVisibleActions = false">取消</el-button>
                        <el-button size="small" type="primary" @click="confirmActionSelect">确定</el-button>
                    </div>

                    <template slot="reference">
                        <el-button type="primary" @click="panelVisibleActions = true">选择 Action 点位</el-button>
                    </template>
                </el-popover>
            </div>

            <!-- Limit 选择 -->
            <div>
                <el-popover placement="bottom-start" width="auto" trigger="click" :visible.sync="panelVisibleLimits"
                    popper-class="action-cascader-popover">
                    <el-cascader-panel v-model="selectedLimitsTemp" :options="cascadeOptions" :props="cascaderProps"
                        class="action-cascader-panel" />
                    <div style="text-align: right; margin-top: 10px;">
                        <el-button size="small" @click="panelVisibleLimits = false">取消</el-button>
                        <el-button size="small" type="primary" @click="confirmLimitSelect">确定</el-button>
                    </div>

                    <template slot="reference">
                        <el-button type="primary" @click="panelVisibleLimits = true">选择 Limit 点位</el-button>
                    </template>
                </el-popover>
            </div>
        </div>

        <!-- Interlock 矩阵表格（仿 Excel） -->
        <el-table :data="tableMatrix" border stripe>
            <!-- Excel左侧三列 -->
            <el-table-column prop="condition" label="Condition" width="120" fixed></el-table-column>
            <el-table-column prop="signal" label="Signal Name" width="180"></el-table-column>
            <el-table-column prop="description" label="Description" width="200"></el-table-column>

            <!-- 动态 Action 列 -->
            <el-table-column v-for="action in table.actions" :key="action.signalName" :label="action.signalName"
                align="center">
                <template #default="{ row }">
                    <!-- 其他行显示 X1/X2 可选 -->
                    <el-checkbox :checked="!!row[action]" @change="onCellChange(row, row.signal, action, $event)">
                        {{ row[action] }}
                    </el-checkbox>
                </template>
            </el-table-column>
        </el-table>

        <!-- ===== Logic 表格（单独一行） ===== -->
        <el-table :show-header="false" :data="tableMatrixLogic" border stripe :style="{ marginTop: '-1px' }"
            :span-method="arraySpanMethod" class="interlock-table">
            <el-table-column prop="condition" label="Condition" width="120" fixed></el-table-column>
            <el-table-column prop="signal" label="Signal Name" width="180"></el-table-column>
            <el-table-column prop="description" label="Description" width="200"></el-table-column>

            <el-table-column v-for="action in table.actions" :key="action" :label="action" align="center">
                <template #default="{ row }">
                    <el-input v-model="row[action]" size="small" placeholder="" />
                </template>
            </el-table-column>
        </el-table>

        <div style="margin-top: 10px; text-align: right;">
            <el-button type="success" @click="saveTable">保存</el-button>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        diDoTables: { type: Array, default: () => [] }
    },
    data() {
        return {
            panelVisibleActions: true,
            panelVisibleLimits: true,
            cascaderProps: {
                multiple: true,
                emitPath: false,
                value: "value",
                label: "label",
                children: "children"
            },
            selectedActionsTemp: [],
            selectedLimitsTemp: [],
            table: {
                actions: [],
                limits: [],
                matrix: {}
            }
        };
    },
    computed: {
        cascadeOptions() {
            return this.diDoTables.map(table => ({
                label: table.name,
                value: table.name,
                children: table.groups.map(group => ({
                    label: group.title,
                    value: group.title,
                    children: group.rows.map(row => ({
                        label: row.signalName,
                        value: {
                            signalName: row.signalName,
                            signalDefinition: row.signalDefinition
                        }
                    }))
                }))
            }));
        },
        tableMatrix() {
            const matrix = this.table.limits.map(limit => {
                const row = {
                    condition: limit.signalName, // Condition 列
                    signal: limit.signalDefinition, // 实际可填信号名
                    description: "", // 预留 Description 列
                };

                this.table.actions.forEach(actionObj => {
                    const index = this.table.matrix[actionObj.signalName]?.indexOf(limit.signalName);
                    row[actionObj.signalName] = index >= 0 ? `X${index + 1}` : "";
                });
                return row;
            });
            return matrix;
        },
        tableMatrixLogic() {
            const row = {
                condition: "Logic", // Condition 列
                signal: "", // 实际可填信号名
                description: "", // 预留 Description 列
            };

            this.table.actions.forEach(actionObj => {
                // const index = this.table.matrix[actionObj]?.indexOf(limit);
                row[actionObj.signalName] = "";
            });
            return [row];
            // return this.tableMatrix.filter(r => r.isLogic);
        }
    },
    methods: {
        confirmActionSelect() {
            this.selectedActionsTemp.forEach(actionObj => {
                console.log('选中对象:', actionObj.signalName, actionObj.module);
                if (!this.table.actions.find(a => a.signalName === actionObj.signalName)) {
                    this.table.actions.push(actionObj);
                    this.table.matrix[actionObj.signalName] = [];
                }
            });
            // this.selectedActionsTemp.forEach(action => {
            //     if (!this.table.actions.includes(action)) {
            //         this.table.actions.push(action);
            //         this.table.matrix[action] = [];
            //     }
            // });
            this.selectedActionsTemp = [];
            this.panelVisibleActions = false;
        },
        confirmLimitSelect() {
            this.selectedLimitsTemp.forEach(limitObj => {
                if (!this.table.limits.find(a => a.signalName === limitObj.signalName)) {
                    this.table.limits.push(limitObj)
                }
            })

            // this.selectedLimitsTemp.forEach(limit => {
            //     if (!this.table.limits.includes(limit)) {
            //         this.table.limits.push(limit);
            //     }
            // });
            this.selectedLimitsTemp = [];
            this.panelVisibleLimits = false;
        },
        onCellChange(row, limit, action, checked) {
            const col = this.table.matrix[action];
            if (checked) {
                if (!col.includes(limit)) col.push(limit);
                const index = col.indexOf(limit) + 1;
                row[action] = "X" + index;
            } else {
                const idx = col.indexOf(limit);
                if (idx >= 0) col.splice(idx, 1);
                row[action] = "";
            }
        },
        saveTable() {
            console.log("保存矩阵数据：", this.table.matrix);
            this.$message.success("Interlock 表保存成功");
        },
        /*
        通过给table传入span-method方法可以实现合并行或列，方法的参数是一个对象，里面包含当前行row、当前列column、当前行号rowIndex、当前列号columnIndex四个属性。该函数可以返回一个包含两个元素的数组，第一个元素代表rowspan，第二个元素代表colspan。 也可以返回一个键名为rowspan和colspan的对象。
        */
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0) {
                if (columnIndex === 0) {
                    return [1, 3];
                } else if (columnIndex === 1 || columnIndex === 2) {
                    return [0, 0];
                }
            }
        },
    }
};
</script>

<style scoped>
.action-cascader-popover {
    overflow-x: auto;
    max-width: 520px;
}

.action-cascader-panel {
    display: inline-flex;
}

/* 让上下两个表格列宽对齐 */
.interlock-table ::v-deep(.el-table__header-wrapper table),
.interlock-table ::v-deep(.el-table__body-wrapper table) {
    table-layout: fixed !important;
    width: 100%;
}

/* 表格对齐风格更接近 Excel */
::v-deep(.el-table th),
::v-deep(.el-table td) {
    text-align: center;
    vertical-align: middle;
    padding: 6px 4px;
    font-size: 13px;
}
</style>
