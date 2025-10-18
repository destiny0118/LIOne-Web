<template>
    <div>
        <!-- 选择 Action 或 Limit -->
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

        <!-- 矩阵表格 -->
        <el-table :data="tableMatrix" border stripe>
            <!-- 第一列：Limit -->
            <el-table-column prop="limit" label="Limit / Action" width="180" fixed></el-table-column>

            <!-- 动态生成 Action 列 -->
            <el-table-column v-for="action in table.actions" :key="action" :label="action">
                <template #default="{ row }">
                    <el-checkbox :checked="!!row[action]" @change="onCellChange(row, row.limit, action, $event)">
                        {{ row[action] }}
                    </el-checkbox>
                </template>
                <!-- Logic 行显示输入框，其它行显示勾选 X1、X2 -->
                <!-- <template v-if="row.isLogic">
                <el-input v-model="row[action]" size="small" />
            </template>
            <template v-else>
                <el-checkbox :checked="!!row[action]" @change="onCellChange(row, row.limit, action, $event)">
                    {{ row[action] }}
                </el-checkbox>
            </template> -->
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
                children: "children",
            },
            selectedActionsTemp: [],
            selectedLimitsTemp: [],
            table: {
                actions: [],
                limits: [],
                matrix: {}, // { action: [limit1, limit2, ...] } 按列存储
            },
        };
    },
    computed: {
        cascadeOptions() {
            return this.diDoTables.map((table) => ({
                label: table.name,
                value: table.name,
                children: table.groups.map((group) => ({
                    label: group.title,
                    value: group.title,
                    children: group.rows.map((row) => ({
                        label: row.signalName,
                        value: row.signalName,
                    })),
                })),
            }));
        },
        tableMatrix() {
            const matrix = this.table.limits.map(limit => {
                const row = { limit };
                this.table.actions.forEach(action => {
                    const index = this.table.matrix[action]?.indexOf(limit);
                    row[action] = index >= 0 ? `X${index + 1}` : "";
                });
                if (limit == 'Logic')
                    row['isLogic'] = true;
                else
                    row['isLogic'] = false;
                return row;
            });
            console.log(matrix)

            // 添加 Logic 行
            // const logicRow = { limit: "Logic", isLogic: true };
            // this.table.actions.forEach(action => {
            //     logicRow[action] = this.logicRow[action] || "";
            // });
            // matrix.push(logicRow);

            return matrix;
        }
    },
    methods: {
        confirmActionSelect() {
            this.selectedActionsTemp.forEach(action => {
                if (!this.table.actions.includes(action)) {
                    this.table.actions.push(action);
                    this.table.matrix[action] = []; // 初始化列
                }
            });
            this.selectedActionsTemp = [];
        },
        confirmLimitSelect() {
            this.selectedLimitsTemp.forEach(limit => {
                if (!this.table.limits.includes(limit)) {
                    this.table.limits.push(limit);
                }
            });
            this.table.limits.push("Logic")
            this.selectedLimitsTemp = [];
        },
        onCellChange(row, limit, action, checked) {
            const col = this.table.matrix[action];
            if (checked) {

                if (!col.includes(limit)) col.push(limit);
                // 获取 col 的长度作为序号
                const index = col.indexOf(limit) + 1; // 序号从 1 开始
                row[action] = "X" + index;
            } else {
                row[action] = ""

                const idx = col.indexOf(limit);
                if (idx >= 0) col.splice(idx, 1);
            }
        },
        saveTable() {
            console.log("保存 Interlock 表矩阵：", this.table.matrix);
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
</style>
