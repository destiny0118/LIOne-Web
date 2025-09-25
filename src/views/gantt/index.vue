<template>
    <el-card shadow="hover">
        <div slot="header" style="display:flex; justify-content:space-between; align-items:center;">
            <span>项目甘特图</span>
            <el-button type="primary" size="small" @click="addTask">
                <i class="el-icon-plus"></i> 添加任务
            </el-button>
        </div>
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
                    }
                ],
                links: []
            },
            personColorMap: {
                张三: "#409EFF",
                李四: "#67C23A",
                王五: "#E6A23C"
            },
            nextTaskId: 3
        };
    },
    mounted() {
        gantt.config.columns = [
            { name: "text", label: "任务名称", width: "*", tree: true, editor: "text" },
            { name: "start_date", label: "开始日期", align: "center", editor: "date" },
            { name: "end_date", label: "结束日期", align: "center", editor: "date" },
            { name: "assignee", label: "负责人", width: 100, align: "center", editor: "select" }
        ];

        gantt.config.scale_unit = "day";
        gantt.config.date_format = "%Y-%m-%d";
        gantt.config.date_scale = "%Y-%m-%d";
        gantt.config.row_height = 40;
        gantt.config.bar_height = 25;
        gantt.config.progress_height = 25;

        // 设置下拉负责人选项
        gantt.config.columns[3].options = ["张三", "李四", "王五"];

        gantt.templates.task_class = (start, end, task) => {
            return task.assignee ? `task-${task.assignee}` : "";
        };

        gantt.init(this.$refs.gantt);
        gantt.parse(this.tasks);

        gantt.attachEvent("onAfterTaskUpdate", (id, task) => {
            this.$message.success(`任务【${task.text}】已更新`);
        });
    },
    methods: {
        addTask() {
            const today = new Date();
            const newTask = {
                id: this.nextTaskId,
                text: "新任务",
                start_date: gantt.date.date_to_str("%Y-%m-%d")(today),
                end_date: gantt.date.date_to_str("%Y-%m-%d")(gantt.date.add(today, 1, "day")),
                progress: 0,
                assignee: "张三"
            };

            console.log("newTask", newTask)
            this.nextTaskId += 1;

            gantt.addTask(newTask);
            gantt.showDate(newTask.start_date); // 滚动到新任务
            this.$message.success("已添加新任务");
        }
    }
};
</script>

<style scoped>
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
