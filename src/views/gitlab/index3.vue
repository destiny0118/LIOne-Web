<template>
    <el-container style="height: 100vh; padding: 20px">
        <!-- 顶部标题 -->
        <el-header style="font-size: 20px; font-weight: bold">
            Git Cherry-Pick 可视化工具
        </el-header>

        <el-main>
            <el-row :gutter="20">
                <!-- 左侧：选择仓库/分支 + Commit记录 -->
                <el-col :span="12">
                    <el-card shadow="hover">
                        <div style="font-weight: bold; margin-bottom: 10px">源仓库</div>

                        <el-form :inline="true" :model="source">
                            <el-form-item label="仓库">
                                <el-select v-model="source.repo" placeholder="选择仓库" @change="loadSourceBranches">
                                    <el-option v-for="r in repos" :key="r" :label="r" :value="r" />
                                </el-select>
                            </el-form-item>
                            <el-form-item label="分支">
                                <el-select v-model="source.branch" placeholder="选择分支" @change="loadCommits">
                                    <el-option v-for="b in sourceBranches" :key="b" :label="b" :value="b" />
                                </el-select>
                            </el-form-item>
                        </el-form>

                        <el-divider></el-divider>

                        <el-table :data="commits" highlight-current-row @current-change="onSelectCommit"
                            style="width: 100%">
                            <el-table-column prop="hash" label="Commit Hash" width="180" />
                            <el-table-column prop="message" label="Message" />
                            <el-table-column prop="author" label="Author" width="120" />
                        </el-table>

                        <div v-if="selectedCommit">
                            <h4 style="margin-top: 10px">修改文件:</h4>
                            <el-table :data="selectedCommit.files" style="width: 100%">
                                <el-table-column prop="filename" label="文件名" />
                                <el-table-column prop="status" label="状态" width="100" />
                            </el-table>
                        </div>
                    </el-card>
                </el-col>

                <!-- 右侧：目标仓库/分支 + 最新文件 -->
                <el-col :span="12">
                    <el-card shadow="hover">
                        <div style="font-weight: bold; margin-bottom: 10px">目标仓库</div>

                        <el-form :inline="true" :model="target">
                            <el-form-item label="仓库">
                                <el-select v-model="target.repo" placeholder="选择仓库" @change="loadTargetBranches">
                                    <el-option v-for="r in repos" :key="r" :label="r" :value="r" />
                                </el-select>
                            </el-form-item>
                            <el-form-item label="分支">
                                <el-select v-model="target.branch" placeholder="选择分支" @change="loadTargetFiles">
                                    <el-option v-for="b in targetBranches" :key="b" :label="b" :value="b" />
                                </el-select>
                            </el-form-item>
                        </el-form>

                        <el-divider></el-divider>

                        <el-table :data="targetFiles" style="width: 100%">
                            <el-table-column prop="filename" label="文件名" />
                            <el-table-column prop="status" label="状态" width="100" />
                        </el-table>

                        <el-button type="primary" style="margin-top: 10px" :disabled="!selectedCommit"
                            @click="performCherryPick">
                            同步修改 (Cherry-Pick)
                        </el-button>
                    </el-card>
                </el-col>
            </el-row>
        </el-main>
    </el-container>
</template>

<script>
export default {
    data() {
        return {
            repos: ["repo1", "repo2"],

            source: { repo: "", branch: "" },
            sourceBranches: [],
            commits: [],
            selectedCommit: null,

            target: { repo: "", branch: "" },
            targetBranches: [],
            targetFiles: [],
        };
    },
    methods: {
        loadSourceBranches() {
            // 模拟加载分支
            this.sourceBranches = ["main", "dev", "feature"];
            this.source.branch = "";
            this.commits = [];
            this.selectedCommit = null;
        },
        loadCommits() {
            // 模拟加载commit列表
            this.commits = [
                { hash: "a1b2c3", message: "Fix bug", author: "Alice", files: [{ filename: "file1.js", status: "modified" }, { filename: "file2.js", status: "added" }] },
                { hash: "d4e5f6", message: "Add feature", author: "Bob", files: [{ filename: "file3.js", status: "modified" }] },
            ];
            this.selectedCommit = null;
        },
        onSelectCommit(commit) {
            this.selectedCommit = commit;
        },
        loadTargetBranches() {
            this.targetBranches = ["main", "dev"];
            this.target.branch = "";
            this.targetFiles = [];
        },
        loadTargetFiles() {
            // 模拟加载文件列表
            this.targetFiles = [
                { filename: "file1.js", status: "modified" },
                { filename: "file2.js", status: "added" },
                { filename: "file3.js", status: "modified" },
            ];
        },
        performCherryPick() {
            if (!this.selectedCommit) return;
            this.$message.success(`已将 commit ${this.selectedCommit.hash} 的修改同步到 ${this.target.branch}`);
            // TODO: 调用后端接口执行 git cherry-pick
        },
    },
};
</script>
