<template>
    <div>
        <!-- 选择 Action 或 Limit -->
        <div style="margin-bottom: 10px; display: flex; gap: 10px;">
            <div>
                <el-popover placement="bottom-start" width="auto" trigger="click" :visible.sync="panelVisible"
                    popper-class="action-cascader-popover">
                    <el-cascader-panel v-model="selectedActions" :options="cascadeOptions" :props="cascaderProps"
                        class="action-cascader-panel" />
                    <div style="text-align: right; margin-top: 10px;">
                        <el-button size="small" @click="panelVisible = false">取消</el-button>
                        <el-button size="small" type="primary" @click="confirmActionSelect">确定</el-button>
                    </div>

                    <template slot="reference">
                        <el-button type="primary" @click="panelVisible = true">选择 Action 点位</el-button>
                    </template>
                </el-popover>
            </div>

            <div>
                <el-popover placement="bottom-start" width="auto" trigger="click" :visible.sync="panelVisible"
                    popper-class="action-cascader-popover">
                    <el-cascader-panel v-model="selectedLimits" :options="cascadeOptions" :props="cascaderProps"
                        class="action-cascader-panel" />
                    <div style="text-align: right; margin-top: 10px;">
                        <el-button size="small" @click="panelVisible = false">取消</el-button>
                        <el-button size="small" type="primary" @click="confirmLimitSelect">确定</el-button>
                    </div>

                    <template slot="reference">
                        <el-button type="primary" @click="panelVisible = true">选择 Limit 点位</el-button>
                    </template>
                </el-popover>
            </div>

        </div>

        <!-- 表格 -->
        <el-table :data="table.limits.map(l => ({ limit: l }))" border stripe>
            <el-table-column prop="limit" label="Limit / Action" width="180" fixed></el-table-column>

            <el-table-column v-for="action in table.actions" :key="action" :label="action">
                <template #default="{ row }">
                    <el-input v-model="row[action]" size="small"></el-input>
                </template>
            </el-table-column>
        </el-table>

        <div style="margin-top: 10px; text-align: right;">
            <el-button type="success" @click="saveTable">保存</el-button>
        </div>
    </div>
</template>

<script>
import { title } from '@/settings';

export default {
    props: {
        diDoTables: { type: Array, default: () => [] }
    },
    data() {
        return {
            panelVisible: false,
            // diDoTables: [
            //     {
            //         name: "点位表 A",
            //         groups: [
            //             {
            //                 title: "阀岛组 1",
            //                 rows: [
            //                     { signalName: "Valve_A1" },
            //                     { signalName: "Valve_A2" },
            //                     { signalName: "Valve_A3" },
            //                     { signalName: "Valve_A1" },
            //                     { signalName: "Valve_A2" },
            //                     { signalName: "Valve_A3" },
            //                     { signalName: "Valve_A1" },
            //                     { signalName: "Valve_A2" },
            //                     { signalName: "Valve_A3" },
            //                 ],
            //             },
            //             {
            //                 title: "阀岛组 2",
            //                 rows: [{ signalName: "Valve_B1" }, { signalName: "Valve_B2" }],
            //             },
            //         ],
            //     },
            //     {
            //         name: "点位表 B",
            //         groups: [
            //             {
            //                 title: "阀岛组 X",
            //                 rows: [{ signalName: "Sensor_X1" }, { signalName: "Sensor_X2" }],
            //             },
            //         ],
            //     },
            // ],
            // ✅ Cascader props 设置
            cascaderProps: {
                multiple: true, // 支持多选
                emitPath: false, // 只返回最后一级（点位名）
                value: "value",
                label: "label",
                children: "children",
            },
            selectedActions: [],
            selectedLimits: [],
            table: {
                limits: [],
                actions: [],
                matrix: {}
            },
        };
    },
    computed: {
        // ✅ 生成级联结构数据
        cascadeOptions() {
            console.log("diDoTables:", this.diDoTables);
            return this.diDoTables.map((table) => ({
                label: table.name,
                value: table.name,
                children: table.groups.map((group) => ({
                    label: group.title,
                    value: group.title,
                    children: group.rows.map((row) => ({
                        label: row.signalName,
                        value: row.signalDefinition,
                    })),
                })),
            }));
        },
        matrixOptions() {

        }
    },
    methods: {
        confirmActionSelect() {
            console.log("confirmActionSelect", this.selectedActions)
            this.selectedActions.forEach((signalName) => {
                if (!this.table.actions.includes(signalName)) {
                    this.table.actions.push(signalName);
                }
            });
            this.selectedActions = [];
        },
        confirmLimitSelect() {
            console.log("confirmLimitSelect", this.selectedActions)
            this.selectedLimits.forEach((signalName) => {
                if (!this.table.limits.includes(signalName)) {
                    this.table.limits.push(signalName);
                }
            });
            this.selectedLimits = [];
        },
        saveTable() {
            console.log("保存 Interlock 表矩阵：", this.table);
            this.$message.success(`Interlock 表 ${this.table.name} 保存成功`);
        }
    }
};
</script>

<style scoped>
.action-cascader-popover {
    overflow-x: auto;
    max-width: 520px;
    /* 限制最大宽度 */
}

.action-cascader-panel {
    display: inline-flex;
}
</style>
