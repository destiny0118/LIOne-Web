<!-- <template>
    <div>
        <div style="margin-bottom: 10px; display: flex; gap: 10px;">
            <el-select v-model="newAction" placeholder="选择Action" filterable>
                <el-option v-for="opt in diDoOptions" :key="opt.id" :label="opt.signalName || opt.module"
                    :value="opt.signalName || opt.module" />
            </el-select>
            <el-button type="primary" @click="addAction">添加Action</el-button>

            <el-select v-model="newLimit" placeholder="选择Limit" filterable>
                <el-option v-for="opt in diDoOptions" :key="opt.id" :label="opt.signalName || opt.module"
                    :value="opt.signalName || opt.module" />
            </el-select>
            <el-button type="primary" @click="addLimit">添加Limit</el-button>
        </div>

        <el-table :data="table.limits.map(l => ({ limit: l, ...table.matrix[l] }))" border stripe>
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
</template> -->

<template>
    <div>
        <!-- 选择 Action 或 Limit -->
        <div style="margin-bottom: 10px; display: flex; gap: 10px;">
            <!-- 选择 Action 点位 -->
            <el-cascader v-model="selectedActions" :options="cascadeOptions" :props="cascaderProps" clearable
                collapse-tags placeholder="选择 Action 点位" style="width: 260px;"></el-cascader>
            <el-button type="primary" @click="confirmActionSelect">添加 Action</el-button>
            <!-- Action 多级选择 -->

            <!-- Limit 多级选择 -->
            <el-popover placement="bottom-start" width="400px" trigger="click">
                <template #reference>
                    <el-button type="primary">选择 Limit 点位</el-button>
                </template>

                <el-collapse v-model="expandedTablesLimit">
                    <el-collapse-item v-for="(table, tIndex) in diDoTables" :key="tIndex" :name="tIndex">
                        <template #title>
                            <b>{{ table.name }}</b>
                        </template>

                        <el-collapse v-model="expandedGroupsLimit">
                            <el-collapse-item v-for="(group, gIndex) in table.groups" :key="gIndex"
                                :name="`${tIndex}-${gIndex}`">
                                <template #title>
                                    {{ group.title }}
                                </template>

                                <el-checkbox-group v-model="selectedLimits">
                                    <el-checkbox v-for="(row, rIndex) in group.rows" :key="rIndex"
                                        :label="row.signalName">
                                        {{ row.signalName }}
                                    </el-checkbox>
                                </el-checkbox-group>
                            </el-collapse-item>
                        </el-collapse>
                    </el-collapse-item>
                </el-collapse>

                <div style="text-align: right; margin-top: 8px;">
                    <el-button size="small" type="success" @click="confirmLimitSelect">确认添加</el-button>
                </div>
            </el-popover>
        </div>

        <!-- 表格 -->
        <el-table :data="table.limits.map(l => ({ limit: l, ...table.matrix[l] }))" border stripe>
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
        // table: { type: Object, required: true },
        // diDoTables: { type: Array, default: () => [] }
    },
    data() {
        return {
            diDoTables: [
                {
                    name: "点位表 A",
                    groups: [
                        {
                            title: "阀岛组 1",
                            rows: [
                                { signalName: "Valve_A1" },
                                { signalName: "Valve_A2" },
                                { signalName: "Valve_A3" },
                                { signalName: "Valve_A1" },
                                { signalName: "Valve_A2" },
                                { signalName: "Valve_A3" },
                                { signalName: "Valve_A1" },
                                { signalName: "Valve_A2" },
                                { signalName: "Valve_A3" },
                            ],
                        },
                        {
                            title: "阀岛组 2",
                            rows: [{ signalName: "Valve_B1" }, { signalName: "Valve_B2" }],
                        },
                    ],
                },
                {
                    name: "点位表 B",
                    groups: [
                        {
                            title: "阀岛组 X",
                            rows: [{ signalName: "Sensor_X1" }, { signalName: "Sensor_X2" }],
                        },
                    ],
                },
            ],
            // ✅ Cascader props 设置
            cascaderProps: {
                multiple: true, // 支持多选
                emitPath: false, // 只返回最后一级（点位名）
                value: "value",
                label: "label",
                children: "children",
            },
            expandedTablesAction: [],
            expandedGroupsAction: [],
            expandedTablesLimit: [],
            expandedGroupsLimit: [],
            selectedActions: [],
            selectedLimits: [],
            table: {
                limits: [],
                actions: [],
                matrix: {}
            },
            newAction: "",
            newLimit: ""
        };
    },
    computed: {
        diDoOptions() {
            console.log("diDoTables:", this.diDoTables);
            return this.diDoTables.flatMap(t => t.groups.flatMap(g => g.rows));
        },
        // ✅ 生成级联结构数据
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
    },
    methods: {
        confirmActionSelect() {
            this.selectedActions.forEach((signalName) => {
                if (!this.table.actions.includes(signalName)) {
                    this.table.actions.push(signalName);
                    this.table.limits.forEach((l) => {
                        if (!this.table.matrix[l]) this.table.matrix[l] = {};
                        this.$set(this.table.matrix[l], signalName, "");
                    });
                }
            });
            this.selectedActions = [];
        },
        // ✅ 这里是你缺少的 confirmLimitSelect
        confirmLimitSelect() {
            this.selectedLimits.forEach((signalName) => {
                if (!this.table.limits.includes(signalName)) {
                    this.table.limits.push(signalName);
                    this.table.matrix[signalName] = {};
                    this.table.actions.forEach((a) => {
                        this.$set(this.table.matrix[signalName], a, "");
                    });
                }
            });
            this.selectedLimits = [];
            this.$message.success("Limit 点位已添加");
        },
        addAction() {
            // if (!this.newAction || this.table.actions?.includes(this.newAction)) return;
            // this.table.actions = this.table.actions || [];
            // this.table.matrix = this.table.matrix || {};
            // this.table.actions.push(this.newAction);
            // this.table.limits?.forEach(l => {
            //     this.table.matrix[l] = this.table.matrix[l] || {};
            //     this.$set(this.table.matrix[l], this.newAction, "");
            // });
            // this.newAction = "";
        },
        addLimit() {
            // if (!this.newLimit || this.table.limits?.includes(this.newLimit)) return;
            // this.table.limits = this.table.limits || [];
            // this.table.matrix = this.table.matrix || {};
            // this.table.limits.push(this.newLimit);
            // this.$set(this.table.matrix, this.newLimit, {});
            // this.table.actions?.forEach(a => {
            //     this.$set(this.table.matrix[this.newLimit], a, "");
            // });
            // this.newLimit = "";
        },
        saveTable() {
            console.log("保存 Interlock 表矩阵：", this.table);
            this.$message.success(`Interlock 表 ${this.table.name} 保存成功`);
        }
    }
};
</script>

<style scoped></style>
