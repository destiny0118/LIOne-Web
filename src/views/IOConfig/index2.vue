<template>
    <div class="app-container">
        <el-card>
            <!-- 搜索 + 新建按钮 -->
            <div style="margin-bottom: 10px; display: flex; justify-content: space-between;">
                <el-input v-model="searchQuery" placeholder="搜索点位表" size="small" clearable @clear="searchTables"
                    @input="searchTables" style="width: 250px;" />
                <el-button type="primary" size="small" @click="showAddDialog = true">
                    新建点位表
                </el-button>
            </div>

            <!-- 点位表 tabs -->
            <el-tabs v-model="activeTableName" type="card" closable @tab-remove="removeTable"
                v-if="filteredTables.length">
                <el-tab-pane v-for="table in filteredTables" :key="table.id" :label="table.name" :name="table.name">
                    <!-- 当前表格显示 -->
                    <div style="border: 1px solid #ebeef5; border-bottom: none;
               text-align: center; font-size: 18px; font-weight: bold; padding: 10px 0;">
                        {{ table.name }} Signal List
                    </div>

                    <div v-for="(group, gIndex) in table.groups" :key="gIndex">
                        <div style="border: 1px solid #ebeef5; border-top: none;
                 display: flex; justify-content: center; align-items: center; 
                 font-size: 16px; font-weight: bold; padding: 8px 0; position: relative;">
                            <span>{{ group.title }}</span>
                            <el-button type="danger" size="mini" style="position: absolute; right: 10px;"
                                @click="removeGroup(table, gIndex)">
                                删除分组
                            </el-button>
                        </div>

                        <el-table :data="group.rows" border stripe style="width: 100%">
                            <el-table-column label="Item" width="100" prop="item" align="center"></el-table-column>
                            <el-table-column label="I/O Module" width="150">
                                <template #default="{ row }">
                                    <el-input v-model="row.module" size="small"></el-input>
                                </template>
                            </el-table-column>
                            <el-table-column label="Signal Name" width="180">
                                <template #default="{ row }">
                                    <el-input v-model="row.signalName" size="small"></el-input>
                                </template>
                            </el-table-column>
                            <el-table-column label="Signal Definition" min-width="200">
                                <template #default="{ row }">
                                    <el-tooltip class="item" effect="dark" :content="row.signalDefinition"
                                        placement="top">
                                        <el-input v-model="row.signalDefinition" size="small"
                                            style="width: 100%;"></el-input>
                                    </el-tooltip>
                                </template>
                            </el-table-column>
                            <el-table-column label="Signal Character" width="150">
                                <template #default="{ row }">
                                    <el-input v-model="row.signalCharacter" size="small"></el-input>
                                </template>
                            </el-table-column>
                            <el-table-column label="Version" width="120">
                                <template #default="{ row }">
                                    <el-input v-model="row.version" size="small"></el-input>
                                </template>
                            </el-table-column>
                            <el-table-column label="Version Definition" min-width="180">
                                <template #default="{ row }">
                                    <el-input v-model="row.versionDefinition" size="small"></el-input>
                                </template>
                            </el-table-column>
                            <el-table-column label="Remark" min-width="120">
                                <template #default="{ row }">
                                    <el-input v-model="row.remark" size="small"></el-input>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>

                    <!-- 新增分组 -->
                    <div style="margin-top: 15px; text-align: right;">
                        <el-dropdown @command="moduleType => addGroup(table, moduleType)">
                            <el-button type="primary">
                                新增分组 <i class="el-icon-arrow-down el-icon--right"></i>
                            </el-button>
                            <el-dropdown-menu slot="dropdown">
                                <el-dropdown-item command="EL2809-EL06">EL2809-EL06</el-dropdown-item>
                                <el-dropdown-item command="EL2624-EL07">EL2624-EL07</el-dropdown-item>
                            </el-dropdown-menu>
                        </el-dropdown>
                    </div>
                </el-tab-pane>
            </el-tabs>
            <div v-else style="text-align: center; color: #999;">暂无点位表</div>
        </el-card>

        <!-- 新建点位表弹窗 -->
        <el-dialog title="新建点位表" :visible.sync="showAddDialog">
            <el-form>
                <el-form-item label="点位表类型" label-width="80px">
                    <el-select v-model="newTableType" placeholder="选择类型">
                        <el-option label="DI" value="DI"></el-option>
                        <el-option label="DO" value="DO"></el-option>
                        <el-option label="AI" value="AI"></el-option>
                        <el-option label="AO" value="AO"></el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="点位表名称" label-width="80px">
                    <el-input v-model="newTableName" placeholder="默认与类型相同，可修改"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="showAddDialog = false">取消</el-button>
                <el-button type="primary" @click="createNewTable">创建</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
let tableIdCounter = 0;

export default {
    data() {
        return {
            tables: [],               // 所有点位表
            activeTableName: "",      // 当前显示的表名
            showAddDialog: false,
            newTableType: "DI",       // 新建类型
            newTableName: "",         // 新建表名
            groupCount: 0,
            itemCounter: 0,
            searchQuery: "",
            filteredTables: [],
        };
    },
    watch: {
        tables: {
            handler() {
                this.searchTables();
            },
            deep: true,
        },
    },
    methods: {
        createNewTable() {
            const type = this.newTableType;
            const name = this.newTableName || type;
            tableIdCounter++;
            const table = { id: tableIdCounter, name, type, groups: [] };
            this.tables.push(table);
            this.activeTableName = name;
            this.showAddDialog = false;
            this.newTableType = type;
            this.newTableName = "";
            this.searchTables();
        },
        removeTable(tabName) {
            const index = this.tables.findIndex(t => t.name === tabName);
            if (index !== -1) this.tables.splice(index, 1);
            this.searchTables();
        },
        addGroup(table, moduleType) {
            this.groupCount++;
            const title = `Group${this.groupCount} (${moduleType})`;
            const rowCount = moduleType === "EL2809-EL06" ? 6 : 7;
            const rows = Array.from({ length: rowCount }, (_, i) => ({
                item: ++this.itemCounter,
                module: `${moduleType}-${i + 1}`,
                signalName: "",
                signalDefinition: "",
                signalCharacter: "",
                version: "",
                versionDefinition: "",
                remark: "",
            }));
            table.groups.push({ title, rows });
        },
        removeGroup(table, index) {
            table.groups.splice(index, 1);
        },
        searchTables() {
            const query = this.searchQuery.toLowerCase();
            this.filteredTables = this.tables.filter(t =>
                t.name.toLowerCase().includes(query)
            );
            if (!this.filteredTables.find(t => t.name === this.activeTableName)) {
                this.activeTableName = this.filteredTables.length ? this.filteredTables[0].name : "";
            }
        },
    },
};
</script>

<style scoped>
.app-container {
    padding: 20px;
}
</style>
