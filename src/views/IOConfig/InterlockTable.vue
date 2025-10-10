<template>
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
</template>

<script>
export default {
    props: {
        table: { type: Object, required: true },
        diDoTables: { type: Array, default: () => [] }
    },
    data() {
        return {
            newAction: "",
            newLimit: ""
        };
    },
    computed: {
        diDoOptions() {
            console.log("diDoTables:", this.diDoTables);
            return this.diDoTables.flatMap(t => t.groups.flatMap(g => g.rows));
        }
    },
    methods: {
        addAction() {
            if (!this.newAction || this.table.actions?.includes(this.newAction)) return;
            this.table.actions = this.table.actions || [];
            this.table.matrix = this.table.matrix || {};
            this.table.actions.push(this.newAction);
            this.table.limits?.forEach(l => {
                this.table.matrix[l] = this.table.matrix[l] || {};
                this.$set(this.table.matrix[l], this.newAction, "");
            });
            this.newAction = "";
        },
        addLimit() {
            if (!this.newLimit || this.table.limits?.includes(this.newLimit)) return;
            this.table.limits = this.table.limits || [];
            this.table.matrix = this.table.matrix || {};
            this.table.limits.push(this.newLimit);
            this.$set(this.table.matrix, this.newLimit, {});
            this.table.actions?.forEach(a => {
                this.$set(this.table.matrix[this.newLimit], a, "");
            });
            this.newLimit = "";
        },
        saveTable() {
            console.log("保存 Interlock 表矩阵：", this.table);
            this.$message.success(`Interlock 表 ${this.table.name} 保存成功`);
        }
    }
};
</script>

<style scoped></style>
