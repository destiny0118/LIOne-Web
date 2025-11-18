<template>
    <div class="app-container">
        <el-card>
            <!-- 搜索 + 新建按钮 -->
            <div style="margin-bottom: 10px; display: flex; justify-content: space-between;">
                <div style="display: flex; gap: 8px;">
                    <el-input v-model="machineId" placeholder="搜索点位表" size="small" clearable style="width: 150px;" />
                    <el-button type="success" size="small" @click="queryTables">
                        选择点位表
                    </el-button>
                </div>

                <el-button type="primary" @click="$router.push('/io-generator/index')">生成配置文件</el-button>


                <el-button type="primary" size="small" @click="showAddDialog = true">
                    新建点位表
                </el-button>
            </div>

            <!-- 点位表 tabs -->
            <el-tabs v-model="activeTableName" type="card" closable @tab-remove="removeTable" v-if="tables.length">
                <el-tab-pane v-for="table in tables" :key="table.id" :label="table.name" :name="table.name">

                    <div v-if="table.version"
                        style="text-align: right; margin-bottom: 8px; color: #666; font-size: 13px;">
                        <el-tag size="small" type="success">版本：V{{ table.version }}</el-tag>
                    </div>
                    <!-- Interlock 表格 -->
                    <keep-alive>
                        <InterlockTable v-show="table.type === 'Interlock'" :interlock-table="table"
                            :di-do-tables="diDoTables" />
                    </keep-alive>
                    <!-- 普通表格 -->
                    <div v-show="table.type != 'Interlock'">
                        <div style="border: 1px solid #ebeef5; border-bottom: none;
                 text-align: center; font-size: 18px; font-weight: bold; padding: 10px 0;">
                            {{ table.name }} Signal List
                        </div>

                        <div v-for="(group, gIndex) in table.groups" :key="gIndex">
                            <div style="border: 1px solid #ebeef5; border-top: none;
                   display: flex; justify-content: center; align-items: center; 
                   font-size: 16px; font-weight: bold; padding: 8px 0; position: relative;">
                                <!-- <span>{{ group.title }}</span> -->
                                <div>
                                    <el-input v-model="group.title" placeholder="请输入分组标题"
                                        style="width: 250px; text-align: center;" />
                                </div>
                                <el-button type="danger" size="mini" style="position: absolute; right: 10px;"
                                    @click="removeGroup(table, gIndex)">
                                    删除分组
                                </el-button>
                            </div>

                            <el-table :data="group.rows" border stripe style="width: 100%">
                                <!-- <el-table-column label="Item" width="100" prop="item" align="center"></el-table-column> -->
                                <el-table-column label="I/O Module" width="180">
                                    <template #default="{ row }">
                                        <el-input v-model="row.module" size="small"></el-input>
                                    </template>
                                </el-table-column>
                                <el-table-column label="Signal Name" width="120">
                                    <template #default="{ row }">
                                        <el-input v-model="row.signalName" size="small"></el-input>
                                    </template>
                                </el-table-column>
                                <el-table-column label="Signal Definition" width="150">
                                    <template #default="{ row }">
                                        <el-tooltip class="item" effect="dark" :content="row.signalDefinition"
                                            placement="top">
                                            <el-input v-model="row.signalDefinition" size="small"
                                                style="width: 100%;"></el-input>
                                        </el-tooltip>
                                    </template>
                                </el-table-column>
                                <el-table-column label="Signal Character" width="400">
                                    <template #default="{ row }">
                                        <el-input v-model="row.signalCharacter" size="small"></el-input>
                                    </template>
                                </el-table-column>
                                <el-table-column label="Version" width="80">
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
                        <div style="margin-top: 15px; display: flex; justify-content: space-between;">
                            <el-button type="primary" @click="openAddGroupDialog(table)">新增分组</el-button>
                            <el-button type="success" size="small" @click="saveTable(table)">保存</el-button>
                        </div>

                    </div>
                </el-tab-pane>
            </el-tabs>

            <div v-else style="text-align: center; color: #999;">暂无点位表</div>
        </el-card>

        <!-- 新建点位表弹窗 -->
        <el-dialog title="新建点位表" :visible.sync="showAddDialog">
            <el-form>
                <el-form-item label="点位表类型" label-width="100px">
                    <el-select v-model="newTableConfig.type" placeholder="选择类型">
                        <el-option label="DI" value="DI"></el-option>
                        <el-option label="DO" value="DO"></el-option>
                        <el-option label="AI" value="AI"></el-option>
                        <el-option label="AO" value="AO"></el-option>
                        <el-option label="Interlock" value="Interlock"></el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="点位表名称" label-width="100px">
                    <el-input v-model="newTableConfig.name" placeholder="默认与类型相同，可修改"></el-input>
                </el-form-item>
                <el-form-item label="所属机台" label-width="100px">
                    <el-input v-model="newTableConfig.id" placeholder="机台编号"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="showAddDialog = false">取消</el-button>
                <el-button type="primary" @click="createNewTable">创建</el-button>
            </span>
        </el-dialog>

        <!-- 新增分组弹窗 -->
        <el-dialog title="新增分组" :visible.sync="showAddGroupDialog">
            <el-form>
                <el-form-item label="阀岛类型" label-width="100px">
                    <el-select v-model="selectedValveIsland" placeholder="选择阀岛类型">
                        <el-option v-for="item in valveIslandDict" :key="item.name" :label="item.name" :value="item" />
                    </el-select>
                </el-form-item>

                <el-form-item label="分组编号" label-width="100px">
                    <el-input-number v-model="selectedGroupIndex" :min="1" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="showAddGroupDialog = false">取消</el-button>
                <el-button type="primary" @click="confirmAddGroup">确认</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script>
import { title } from "@/settings";
import InterlockTable from "./InterlockTable.vue";
import { ioTableInsert, ioTableQuery, valveIslandQueryAll } from "@/api/ioconfig"

export default {
    components: { InterlockTable },
    data() {
        return {
            tables: [],
            activeTableName: "",
            showAddDialog: false,
            newTableConfig: {
                type: "DI",
                name: "",
                id: ""
            },

            machineId: "",
            valveIslandDict: [
                { label: 'EL2809-EL06', value: '6' },
                { label: 'EL2624-EL07', value: '7' },
                { label: 'EL1008-EL10', value: '10' }],//电气阀岛配置
            valveIslandCounter: {},   //电气阀岛计数器

            // 👇 新增分组弹窗控制
            showAddGroupDialog: false,
            currentTableForAdd: null,
            selectedValveIsland: null,
            selectedGroupIndex: 1,
        };
    },
    created() {
        this.valveIslandSearch()
    },
    computed: {
        diDoTables() {
            return this.tables.filter(t => t.type === "DI" || t.type === "DO");
        }
    },
    watch: {

    },
    methods: {
        createNewTable() {
            //点位表类型、点位表名称
            const type = this.newTableConfig.type;
            const name = this.newTableConfig.name || type;
            // const machineId = this.newTableConfig.id;
            console.log("新建表：", name, type);
            const table = {
                name, type, machineId: this.machineId, groups: [],
            };
            this.tables.push(table);
            this.activeTableName = name;
            this.showAddDialog = false;
            this.newTableConfig.type = type;
            this.newTableConfig.name = "";
        },
        removeTable(tabName) {
            const index = this.tables.findIndex(t => t.name === tabName);
            if (index !== -1) this.tables.splice(index, 1);
        },
        valveIslandSearch() {
            valveIslandQueryAll().then(res => {
                // this.total = res.total;
                this.valveIslandDict = res;
            })
            console.log(this.valveIslandDict)
        },
        openAddGroupDialog(table) {
            this.currentTableForAdd = table;
            this.selectedValveIsland = null;
            this.selectedGroupIndex = 1;
            this.showAddGroupDialog = true;
        },
        confirmAddGroup() {
            if (!this.selectedValveIsland) {
                this.$message.warning("请选择阀岛类型");
                return;
            }
            const item = this.selectedValveIsland;
            const index = this.selectedGroupIndex;
            this.addGroup(this.currentTableForAdd, item, index);
            this.showAddGroupDialog = false;
        },
        // item为一个阀岛元素
        addGroup(table, item, index) {
            this.valveIslandCounter[item.name] = (this.valveIslandCounter[item.name] || 0) + 1;
            console.log("addGroup:", this.valveIslandCounter)
            const title = `${item.name}-${this.valveIslandCounter[item.name]}`;
            const rowCount = item.pointCount;
            let itemCounter = table.groups.reduce((sum, group) => sum + group.rows.length, 0);
            const rows = Array.from({ length: rowCount }, (_, i) => ({
                item: ++itemCounter,
                module: `${item.name}-${this.valveIslandCounter[item.name]}-${i + 1}`,  //阀岛名-第几个-第几个接口
                signalName: `${table.type}${index}_${i + 1}`,
                signalDefinition: `${table.type}_`,
                signalCharacter: "",
                version: "",
                versionDefinition: "",
                remark: "",
            }));
            table.groups.push({ title, rows });
            console.log(table)
        },
        removeGroup(table, index) {
            table.groups.splice(index, 1);
        },
        saveTable(table) {
            ioTableInsert(table).then(res => {
                console.log("queryIPConfig:", res)
                this.IPConfigList = res
            }).catch(err => {
                this.$message.error('获取IPConfig数据失败: ' + err.message)
            })
            console.log("保存表格：", table.name, table.groups);
            this.$message.success(`表格 ${table.name} 保存成功`);
        },
        queryTables() {
            ioTableQuery({ 'machineId': this.machineId }).then(res => {
                console.log("queryTables", res)
                this.tables = res
                if (!this.tables.find(t => t.name === this.activeTableName)) {
                    this.activeTableName = this.tables.length ? this.tables[0].name : "";
                }
            })
        }
    },
};
</script>

<style scoped>
.app-container {
    padding: 20px;
}
</style>
