<template>
    <div class="app-container">
        <el-card>
            <!-- 表格总标题 -->
            <div style="border: 1px solid #ebeef5; border-bottom: none;
               text-align: center; font-size: 18px; font-weight: bold; padding: 10px 0;">
                DO Signal List
            </div>

            <!-- 分组渲染 -->
            <div v-for="(group, gIndex) in tableGroups" :key="gIndex">
                <!-- 分组小标题 + 删除按钮 -->
                <div style="border: 1px solid #ebeef5; border-top: none;
                 display: flex; justify-content: center; align-items: center; 
                 font-size: 16px; font-weight: bold; padding: 8px 0; position: relative;">
                    <span>{{ group.title }}</span>
                    <el-button type="danger" size="mini" style="position: absolute; right: 10px;"
                        @click="removeGroup(gIndex)">
                        删除分组
                    </el-button>
                </div>

                <!-- 分组表格 -->
                <el-table :data="group.rows" border stripe style="width: 100%">
                    <el-table-column label="Item" width="100" prop="item" align="center">
                    </el-table-column>

                    <el-table-column label="I/O Module" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.module" size="small"></el-input>
                        </template>
                    </el-table-column>

                    <el-table-column label="Signal Name" width="180">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.signalName" size="small"></el-input>
                        </template>
                    </el-table-column>

                    <!-- <el-table-column label="Signal Definition" min-width="200">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.signalDefinition" size="small"></el-input>
                        </template>
                    </el-table-column> -->

                    <el-table-column label="Signal Definition" min-width="200">
                        <template slot-scope="scope">
                            <el-tooltip class="item" effect="dark" :content="scope.row.signalDefinition"
                                placement="top">
                                <el-input v-model="scope.row.signalDefinition" size="small"
                                    style="width: 100%;"></el-input>
                            </el-tooltip>
                        </template>
                    </el-table-column>


                    <el-table-column label="Signal Character" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.signalCharacter" size="small"></el-input>
                        </template>
                    </el-table-column>

                    <el-table-column label="Version" width="120">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.version" size="small"></el-input>
                        </template>
                    </el-table-column>

                    <el-table-column label="Version Definition" min-width="180">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.versionDefinition" size="small"></el-input>
                        </template>
                    </el-table-column>

                    <el-table-column label="Remark" min-width="120">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.remark" size="small"></el-input>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <!-- 新增按钮 -->
            <div style="margin-top: 15px; text-align: right;">
                <el-dropdown @command="addGroup">
                    <el-button type="primary">
                        新增分组 <i class="el-icon-arrow-down el-icon--right"></i>
                    </el-button>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item command="EL2809-EL06">EL2809-EL06</el-dropdown-item>
                        <el-dropdown-item command="EL2624-EL07">EL2624-EL07</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
            </div>
        </el-card>
    </div>
</template>

<script>
export default {
    name: "SignalTable",
    data() {
        return {
            groupCount: 0, // 统计 DO 分组数量
            tableGroups: [], // 分组表格数据
            itemCounter: 0, // Item 自增计数器
        };
    },
    methods: {
        addGroup(moduleType) {
            this.groupCount++;
            let title = `DO${this.groupCount} (${moduleType})`;
            let rows = [];

            let rowCount = moduleType === "EL2809-EL06" ? 6 : 7;

            for (let i = 1; i <= rowCount; i++) {
                this.itemCounter++;
                rows.push({
                    item: this.itemCounter,
                    module: `${moduleType}-${i}`,
                    signalName: "",
                    signalDefinition: "",
                    signalCharacter: "",
                    version: "",
                    versionDefinition: "",
                    remark: "",
                });
            }

            this.tableGroups.push({ title, rows });
        },
        removeGroup(index) {
            this.tableGroups.splice(index, 1);
            // 注意：这里不回退 itemCounter，保持全局唯一自增
        },
    },
};
</script>

<style scoped>
.app-container {
    padding: 20px;
}
</style>
