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
            <el-table-column v-for="action in table.actions" :key="action" :label="action" align="center">
                <template #default="{ row }">
                    <!-- Logic 行显示输入框 -->
                    <template v-if="row.isLogic">
                        <el-input v-model="row[action]" size="small" placeholder="Logic" />
                    </template>
                    <!-- 其他行显示 X1/X2 可选 -->
                    <template v-else>
                        <el-checkbox :checked="!!row[action]" @change="onCellChange(row, row.signal, action, $event)">
                            {{ row[action] }}
                        </el-checkbox>
                    </template>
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
                        value: row.signalName
                    }))
                }))
            }));
        },
        tableMatrix() {
            const matrix = this.table.limits.map(limit => {
                const row = {
                    condition: limit, // Condition 列
                    signal: limit, // 实际可填信号名
                    description: "", // 预留 Description 列
                    isLogic: limit === "Logic"
                };

                this.table.actions.forEach(action => {
                    const index = this.table.matrix[action]?.indexOf(limit);
                    row[action] = index >= 0 ? `X${index + 1}` : "";
                });
                return row;
            });
            return matrix;
        }
    },
    methods: {
        confirmActionSelect() {
            this.selectedActionsTemp.forEach(action => {
                if (!this.table.actions.includes(action)) {
                    this.table.actions.push(action);
                    this.table.matrix[action] = [];
                }
            });
            this.selectedActionsTemp = [];
            this.panelVisibleActions = false;
        },
        confirmLimitSelect() {
            this.selectedLimitsTemp.forEach(limit => {
                if (!this.table.limits.includes(limit)) {
                    this.table.limits.push(limit);
                }
            });
            // 永远在最后添加 Logic 行
            if (!this.table.limits.includes("Logic")) {
                this.table.limits.push("Logic");
            }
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
        }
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

/* 表格对齐风格更接近 Excel */
::v-deep(.el-table th),
::v-deep(.el-table td) {
    text-align: center;
    vertical-align: middle;
    padding: 6px 4px;
    font-size: 13px;
}
</style>
