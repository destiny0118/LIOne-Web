<!--
文件: GitlabCherryPick.vue
说明: 前端单文件组件 (Vue 2 / Vue CLI) 使用 element-ui 实现，负责展示仓库提交并模拟 cherry-pick 效果（无需真实后端）。
-->
<template>
    <div class="git-sync-container" style="padding: 20px;">
        <el-card>
            <div slot="header">
                <span>代码同步 — 模拟 cherry-pick 界面</span>
            </div>

            <el-form :model="form" label-width="120px" size="small">
                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-form-item label="源仓库 (A)">
                            <el-input v-model="form.repoA" placeholder="示例: repoA.git" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="目标仓库 (B)">
                            <el-input v-model="form.repoB" placeholder="示例: repoB.git" />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-form-item label="分支 (A -> B)">
                            <el-input v-model="form.branchB" placeholder="目标分支，例如 main" />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="24">
                        <el-button type="primary" :loading="loading.commits"
                            @click="fetchCommits">读取源仓库提交记录(模拟)</el-button>
                        <el-button @click="clear">清除</el-button>
                    </el-col>
                </el-row>
            </el-form>

            <el-divider></el-divider>

            <div v-if="commits.length">
                <el-table :data="commits" style="width: 100%" stripe>
                    <el-table-column prop="short_id" label="SHA" width="120" />
                    <el-table-column prop="title" label="提交信息" />
                    <el-table-column prop="author_name" label="作者" width="120" />
                    <el-table-column prop="created_at" label="提交时间" width="180" />
                    <el-table-column label="操作" width="220">
                        <template slot-scope="scope">
                            <el-button size="mini" @click="showDiff(scope.row)">查看详情</el-button>
                            <el-button type="success" size="mini"
                                :loading="loading.cherry && cherryTarget === scope.row.id"
                                @click="cherryPick(scope.row)">模拟 cherry-pick</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <el-dialog title="提交详情" :visible.sync="dialogVisible" width="60%">
                <pre style="white-space: pre-wrap;">{{ selectedCommitDetail }}</pre>
                <span slot="footer" class="dialog-footer">
                    <el-button @click="dialogVisible = false">关闭</el-button>
                </span>
            </el-dialog>

            <el-footer style="margin-top: 12px;">
                <div v-if="lastResult" style="word-break: break-word;">
                    <strong>最后结果：</strong>
                    <div>{{ lastResult }}</div>
                </div>
            </el-footer>
        </el-card>
    </div>
</template>

<script>
export default {
    name: 'GitlabCherryPickMock',
    data() {
        return {
            form: {
                repoA: 'https://gitlab.com/group/repoA.git',
                repoB: 'https://gitlab.com/group/repoB.git',
                branchB: 'main'
            },
            commits: [],
            selectedCommitDetail: '',
            dialogVisible: false,
            loading: {
                commits: false,
                cherry: false
            },
            cherryTarget: null,
            lastResult: ''
        }
    },
    methods: {
        clear() {
            this.commits = []
            this.lastResult = ''
        },
        async fetchCommits() {
            this.loading.commits = true
            this.commits = []
            setTimeout(() => {
                this.commits = [
                    {
                        id: 'abc123456',
                        short_id: 'abc1234',
                        title: '修复登录 bug',
                        author_name: '张三',
                        created_at: '2025-09-20 10:23:45'
                    },
                    {
                        id: 'def789012',
                        short_id: 'def7890',
                        title: '新增用户资料页面',
                        author_name: '李四',
                        created_at: '2025-09-21 14:11:30'
                    }
                ]
                this.loading.commits = false
            }, 800)
        },
        showDiff(commit) {
            this.selectedCommitDetail = `提交 ${commit.short_id}:\n作者: ${commit.author_name}\n信息: ${commit.title}\n\n(这里展示模拟的 diff 内容...)`
            this.dialogVisible = true
        },
        async cherryPick(commit) {
            this.loading.cherry = true
            this.cherryTarget = commit.id
            this.lastResult = ''
            setTimeout(() => {
                this.lastResult = `成功将提交 ${commit.short_id} 应用到 ${this.form.repoB} 的 ${this.form.branchB} 分支 (模拟)`
                this.$message.success('模拟 cherry-pick 成功')
                this.loading.cherry = false
                this.cherryTarget = null
            }, 1200)
        }
    }
}
</script>

<style scoped>
.git-sync-container {
    max-width: 900px;
    margin: 0 auto
}
</style>
