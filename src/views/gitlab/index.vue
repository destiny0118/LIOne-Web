<template>
    <el-container style="height: 100vh; padding: 20px">
        <el-header style="font-size: 20px; font-weight: bold">
            Git Cherry-Pick 可视化工具（Diff 可视化）
        </el-header>

        <el-main>
            <el-row :gutter="20">
                <!-- 左侧：commit diff -->
                <el-col :span="12">
                    <el-card shadow="hover">
                        <div style="font-weight: bold; margin-bottom: 10px">源仓库 Commit Diff</div>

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
                            <h4 style="margin-top: 10px">文件修改差异:</h4>
                            <el-table :data="selectedCommit.files" highlight-current-row @current-change="onSelectFile"
                                style="width: 100%">
                                <el-table-column prop="filename" label="文件名" />
                            </el-table>

                            <div v-if="currentDiff" style="margin-top:10px;">
                                <div v-html="currentDiff"
                                    style="height:300px; overflow:auto; border:1px solid #ddd; padding:10px; background:#f5f5f5">
                                </div>
                            </div>
                        </div>
                    </el-card>
                </el-col>

                <!-- 右侧：目标仓库内容 + cherry-pick -->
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

                        <el-table :data="targetFiles" highlight-current-row @current-change="onSelectTargetFile"
                            style="width: 100%">
                            <el-table-column prop="filename" label="文件名" />
                        </el-table>

                        <div v-if="currentFile">
                            <h4 style="margin-top: 10px">目标文件内容: {{ currentFile.filename }}</h4>
                            <pre
                                style="height:300px; overflow:auto; background:#f5f5f5; padding:10px;">{{ currentFile.content }}</pre>
                        </div>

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
import Diff from 'diff';
import Diff2Html from 'diff2html';
import 'diff2html/bundles/css/diff2html.min.css';

export default {
    data: function () {
        return {
            repos: ['repo1', 'repo2'],
            source: { repo: '', branch: '' },
            sourceBranches: [],
            commits: [],
            selectedCommit: null,
            selectedFile: null,
            currentDiff: '',

            target: { repo: '', branch: '' },
            targetBranches: [],
            targetFiles: [],
            currentFile: null
        };
    },
    methods: {
        loadSourceBranches: function () {
            this.sourceBranches = ['main', 'dev', 'feature'];
            this.source.branch = '';
            this.commits = [];
            this.selectedCommit = null;
            this.selectedFile = null;
            this.currentDiff = '';
        },
        loadCommits: function () {
            // 模拟 commit 列表
            this.commits = [
                {
                    hash: 'a1b2c3',
                    message: 'Fix bug',
                    author: 'Alice',
                    files: [
                        { filename: 'file1.js', contentBefore: "console.log('旧内容');", contentAfter: "console.log('新内容');" },
                        { filename: 'file2.js', contentBefore: "var a=1;", contentAfter: "var a=2;" }
                    ]
                }
            ];
            this.selectedCommit = null;
            this.selectedFile = null;
            this.currentDiff = '';
        },
        onSelectCommit: function (commit) {
            this.selectedCommit = commit;
            if (commit) {
                this.loadTargetFiles();
            }
        },
        onSelectFile: function (file) {
            if (!file) {
                this.currentDiff = '';
                return;
            }
            this.selectedFile = file;

            // 生成 diff HTML，只显示修改部分
            var patch = Diff.createPatch(file.filename, file.contentBefore, file.contentAfter);
            this.currentDiff = Diff2Html.getPrettyHtml(patch, {
                inputFormat: 'diff',
                showFiles: false,
                matching: 'lines',
                outputFormat: 'side-by-side'
            });
        },
        loadTargetBranches: function () {
            this.targetBranches = ['main', 'dev'];
            this.target.branch = '';
            this.targetFiles = [];
        },
        loadTargetFiles: function () {
            if (!this.selectedCommit) return;
            // 仅显示左侧 commit 修改的文件
            this.targetFiles = this.selectedCommit.files.map(function (f) {
                return { filename: f.filename, content: f.contentBefore };
            });
        },
        onSelectTargetFile: function (file) {
            if (!file) return;
            this.currentFile = { filename: file.filename, content: file.content };
        },
        performCherryPick: function () {
            if (!this.selectedCommit) return;
            this.$message.success('已将 commit ' + this.selectedCommit.hash + ' 的修改同步到目标分支');
            // TODO: 调用后端接口执行 git cherry-pick
        }
    }
};
</script>
