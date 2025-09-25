<template>
    <el-card shadow="hover">
        <div slot="header">项目甘特图</div>
        <div ref="gantt" style="width:100%; height:500px;"></div>
    </el-card>
</template>

<script>
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";
import gantt from "dhtmlx-gantt";

export default {
    name: "ProjectGantt",
    data() {
        return {
            tasks: {
                data: [
                    {
                        id: 1,
                        text: "需求分析",
                        start_date: "2025-09-20",
                        end_date: "2025-09-25",
                        progress: 0.8,
                        assignee: "张三"
                    },
                    {
                        id: 2,
                        text: "界面设计",
                        start_date: "2025-09-22",
                        end_date: "2025-09-28",
                        progress: 0.5,
                        assignee: "李四"
                    },
                    {
                        id: 3,
                        text: "后端开发",
                        start_date: "2025-09-26",
                        end_date: "2025-10-05",
                        progress: 0.3,
                        assignee: "王五"
                    }
                ],
                links: []
            },
            personColorMap: {
                张三: "#409EFF",
                李四: "#67C23A",
                王五: "#E6A23C"
            }
        };
    },
    mounted() {
        // 配置 gantt
        gantt.config.columns = [
            { name: "text", label: "任务名称", width: "*", tree: true },
            { name: "start_date", label: "开始日期", align: "center" },
            { name: "end_date", label: "结束日期", align: "center" },
            { name: "assignee", label: "负责人", width: 100, align: "center" }
        ];

        gantt.config.scale_unit = "day";
        gantt.config.date_format = "%Y-%m-%d";
        gantt.config.date_scale = "%Y-%m-%d";
        gantt.config.scale_height = 50;
        gantt.config.row_height = 40;
        gantt.config.bar_height = 25;
        gantt.config.progress_height = 25;

        // 渲染颜色（根据负责人）
        gantt.templates.task_class = (start, end, task) => {
            return task.assignee ? `task-${task.assignee}` : "";
        };

        gantt.init(this.$refs.gantt);
        gantt.parse(this.tasks);

        // 拖拽修改日期/进度事件
        gantt.attachEvent("onAfterTaskUpdate", (id, task) => {
            this.$message.success(`任务【${task.text}】已更新`);
        });
    }
};
</script>

<style scoped>
/* 不同人员颜色 */
.task-张三 .gantt_task_content {
    background-color: #409EFF !important;
}

.task-李四 .gantt_task_content {
    background-color: #67C23A !important;
}

.task-王五 .gantt_task_content {
    background-color: #E6A23C !important;
}
</style>
