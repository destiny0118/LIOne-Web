<template>
    <div class="app-container">
        <!-- 顶部工具栏 -->
        <el-card class="toolbar-card" shadow="never">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <!-- 搜索栏 -->
                <div style="display: flex; gap: 10px; align-items: center;">
                    <el-input v-model="searchKeyword" placeholder="搜索阀岛名称" size="small" clearable style="width: 200px;"
                        @input="handleSearch" />
                    <el-button type="primary" size="small" @click="openDialog()">新建阀岛</el-button>
                </div>
            </div>
        </el-card>

        <!-- 阀岛列表表格 -->
        <el-card class="table-card" shadow="never" style="margin-top: 10px;">
            <el-table :data="tableData" border stripe style="width: 100%;">
                <!-- <el-table-column prop="id" label="编号" width="80" align="center" /> -->
                <el-table-column prop="name" label="阀岛名称" />
                <el-table-column prop="pointCount" label="点位数量" width="120" align="center" />
                <el-table-column prop="description" label="描述" />
                <el-table-column prop="remark" label="备注" />
                <el-table-column label="操作" width="150" align="center">
                    <template #default="{ row }">
                        <el-button type="primary" size="mini" @click="openDialog(row)">编辑</el-button>
                        <el-button type="danger" size="mini" @click="handleDelete(row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <!-- 分页 -->
            <div style="margin-top: 10px; text-align: right;">
                <el-pagination background layout="prev, pager, next, sizes, total" :total="total"
                    :page-sizes="[5, 10, 20, 50]" :page-size.sync="pageSize" :current-page.sync="currentPage" />
            </div>
        </el-card>

        <!-- 添加/编辑阀岛对话框 -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="400px">
            <el-form :model="form" label-width="100px" :rules="rules" ref="formRef">
                <el-form-item label="阀岛名称" prop="name">
                    <el-input v-model="form.name" placeholder="请输入名称" />
                </el-form-item>
                <el-form-item label="点位数量" prop="pointCount">
                    <el-input-number v-model="form.pointCount" :min="1" :max="64" />
                </el-form-item>
                <el-form-item label="描述">
                    <el-input v-model="form.description" placeholder="描述信息" />
                </el-form-item>
                <el-form-item label="备注">
                    <el-input type="textarea" v-model="form.remark" placeholder="可选" />
                </el-form-item>
            </el-form>

            <template #footer>
                <div style="text-align: right;">
                    <el-button @click="dialogVisible = false">取消</el-button>
                    <el-button type="primary" @click="handleSubmit">保存</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script>
import { valveIslandInsert, valveIslandQuery, valveIslandDelete } from "@/api/ioconfig"
export default {
    name: 'ValveIslandConfig',
    data() {
        return {
            searchKeyword: '',
            currentPage: 1,
            pageSize: 10,
            total: 0,
            tableData: {
                id: -1, name: null, pointCount: null, description: null, remark: null, is_deleted: null
            },
            dialogVisible: false,
            dialogTitle: '新建阀岛',
            form: {
                id: null,
                name: '',
                pointCount: 8,
                description: '',
                remark: ''
            },
            rules: {
                name: [{ required: true, message: '请输入阀岛名称', trigger: 'blur' }],
                pointCount: [{ required: true, message: '请输入点位数量', trigger: 'change' }]
            }
        }
    },
    created() {
        this.handleSearch()
    },
    methods: {
        handleSearch() {
            let params = {
                "currentPage": this.currentPage,
                "pageSize": this.pageSize,
            }
            valveIslandQuery(params).then(res => {
                this.total = res.total;
                this.tableData = res.records;
            })
            console.log(this.tableData)
        },
        openDialog(row) {
            if (row) {
                this.dialogTitle = '编辑阀岛';
                this.form = { ...row };
            } else {
                this.dialogTitle = '新建阀岛';
                this.form = { id: -1, name: '', pointCount: 8, description: '', remark: '' };
            }
            this.dialogVisible = true;
        },
        handleSubmit() {
            valveIslandInsert(this.form).then(res => {
                this.handleSearch();
            }).catch(err => {

            })
            this.dialogVisible = false;
        },
        handleDelete(row) {
            this.$confirm(`确定删除阀岛 “${row.name}” 吗？`, '提示', {
                type: 'warning'
            }).then(() => {
                valveIslandDelete({ "id": row.id }).then(res => {
                    this.handleSearch()
                })
            }).catch(() => { });
        }
    }
}
</script>

<style scoped>
.app-container {
    padding: 20px;
}

.toolbar-card {
    padding: 10px 20px;
}

.table-card {
    padding: 10px 20px;
}
</style>
