<template>
    <div class="io-config-generator app-container">
        <el-card shadow="hover">
            <div slot="header" class="clearfix">
                <span>IO 配置文件生成器</span>
            </div>

            <!-- 基本信息 -->
            <el-form inline label-width="100px">
                <el-form-item label="机台编号">
                    <el-input v-model="machineId" placeholder="输入机台编号" size="small" style="width: 160px;" />
                </el-form-item>
                <el-form-item label="导入点位表">
                    <el-upload action="" :auto-upload="false" :show-file-list="false" accept=".json"
                        :on-change="handleImport">
                        <el-button type="primary" size="small">导入 JSON</el-button>
                    </el-upload>
                </el-form-item>
            </el-form>

            <!-- 固定四类表格配置 -->
            <el-table :data="tables" border stripe size="small" style="margin-top: 10px;">
                <el-table-column prop="type" label="类型" width="100" />
                <el-table-column label="分组数" width="120">
                    <template slot-scope="{ row }">
                        <el-input v-model="row.groupCount" :min="1" size="small" />
                    </template>
                </el-table-column>
                <el-table-column label="每组点位" width="120">
                    <template slot-scope="{ row }">
                        <el-input v-model="row.pointsPerGroup" :min="1" size="small" />
                    </template>
                </el-table-column>
            </el-table>

            <!-- 操作按钮 -->
            <div style="margin-top: 20px;">
                <el-button type="primary" size="small" @click="generateAll">
                    一键生成全部配置
                </el-button>
                <el-button type="success" size="small" @click="downloadAll">
                    下载 ZIP
                </el-button>
            </div>

            <!-- 单独生成 -->
            <div style="margin-top: 15px; display: flex; flex-wrap: wrap; gap: 10px;">
                <el-button size="small" v-for="type in configTypes" :key="type" @click="generateConfig(type)">
                    生成 {{ type }}
                </el-button>
            </div>

            <!-- 预览 -->
            <el-dialog title="配置预览" :visible.sync="previewVisible" width="50%">
                <pre style="background:#f5f5f5; padding:10px; border-radius:6px; max-height:400px; overflow:auto;">
        {{ previewContent }}
    </pre>
                <span slot="footer">
                    <el-button @click="previewVisible = false">关闭</el-button>
                </span>
            </el-dialog>
        </el-card>
    </div>
</template>

<script>
import { ioDefine } from '@/api/ioconfig';

export default {
    name: "IOConfigGenerator",
    data() {
        return {
            machineId: "",
            tables: [
                { type: "DI", groupCount: 2, pointsPerGroup: 8 },
                { type: "DO", groupCount: 2, pointsPerGroup: 8 },
                { type: "AI", groupCount: 1, pointsPerGroup: 4 },
                { type: "AO", groupCount: 1, pointsPerGroup: 4 },
            ],
            configTypes: ["ioDefine", "interlock", "DeviceModelCluster", "IOProviderConfig"],
            previewVisible: false,
            previewContent: "",
        };
    },
    methods: {
        handleImport(file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    this.tables = JSON.parse(e.target.result);
                    this.$message.success("导入成功");
                } catch (err) {
                    this.$message.error("文件格式错误");
                }
            };
            reader.readAsText(file.raw);
        },
        buildConfig(type) {
            const base = { machineId: this.machineId, time: new Date().toISOString() };
            const ioData = this.tables.map(t => ({
                type: t.type,
                groupCount: t.groupCount,
                pointsPerGroup: t.pointsPerGroup,
                total: t.groupCount * t.pointsPerGroup
            }));
            switch (type) {
                case "ioDefine":
                    return { ...base, io: ioData };
                case "interlock":
                    return { ...base, interlock: ioData };
                case "DeviceModelCluster":
                    return { ...base, cluster: ioData };
                case "IOProviderConfig":
                    return { ...base, provider: ioData };
                default:
                    return base;
            }
        },
        async generateConfig(type) {
            if (type == "ioDefine") {
                let cfg = {}
                // 遍历 this.tables，构建 cfg 字典
                for (let line of this.tables) {
                    cfg[line.type] = {
                        groupCount: line.groupCount, // 从 line 获取 groupCount
                        pointsPerGroup: line.pointsPerGroup // 从 line 获取 pointsPerGroup
                    };
                }

                try {
                    const res = await ioDefine({
                        machineID: this.machineId,
                        cfg: cfg
                    });

                    // 👇 从 blob 创建下载链接
                    const blob = new Blob([res], { type: "application/octet-stream" });
                    const url = window.URL.createObjectURL(blob);

                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "_ioDefine.xml"; // 指定下载文件名
                    a.click();

                    window.URL.revokeObjectURL(url);
                    this.$message.success("文件生成成功！");
                } catch (err) {
                    console.error(err);
                    this.$message.error("生成失败！");
                }
                // ioDefine({ "machineID": this.machineId, cfg: cfg }).then(res => {
                //     console.log("generateConfig", res)
                //     // 从后端接口获取文件的下载链接
                //     const fileUrl = '/static/_ioDefine.xml';  // 假设后端返回的文件路径

                //     // 创建一个临时的 <a> 标签，模拟点击下载
                //     const a = document.createElement('a');
                //     a.href = fileUrl;
                //     a.download = '_ioDefine.xml'; // 设置下载文件的名称
                //     document.body.appendChild(a);
                //     a.click();
                //     document.body.removeChild(a);
                // })
            }
            // const content = JSON.stringify(this.buildConfig(type), null, 2);
            // this.previewContent = content;
            // this.previewVisible = true;
            // this.downloadFile(`${type}_${this.machineId}.json`, content);
        },
        generateAll() {
            this.configTypes.forEach((t) => this.generateConfig(t));
            this.$message.success("全部配置已生成");
        },
        async downloadAll() {
            const zip = new JSZip();
            for (const type of this.configTypes) {
                const content = JSON.stringify(this.buildConfig(type), null, 2);
                zip.file(`${type}_${this.machineId}.json`, content);
            }
            const blob = await zip.generateAsync({ type: "blob" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `IOConfigs_${this.machineId}.zip`;
            a.click();
        },
        downloadFile(name, content) {
            const blob = new Blob([content], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = name;
            a.click();
            URL.revokeObjectURL(url);
        },
    },
};
</script>

<style scoped>
.io-config-generator {
    max-width: 100%;
    margin: auto;
    padding: 20px;
}
</style>
