<template>
    <el-container>
        <el-header style="font-size: 18px; font-weight: bold">
            互锁点位配置
        </el-header>

        <el-main>
            <!-- 矩阵表格 -->
            <el-table :data="limits" border>
                <!-- 第一列：Limit 条件 -->
                <el-table-column label="Limit 条件" prop="name" fixed></el-table-column>

                <!-- 每一列 Action -->
                <el-table-column v-for="(action, aIndex) in actions" :key="aIndex" :label="action">
                    <template slot-scope="{ row }">
                        <el-checkbox v-model="matrix[row.id][action]" @change="updateExpr(action)" />
                    </template>
                </el-table-column>
            </el-table>

            <!-- 每个 Action 的逻辑编辑器 -->
            <el-row :gutter="20" style="margin-top: 20px">
                <el-col v-for="(action, aIndex) in actions" :key="aIndex" :span="8">
                    <el-card shadow="hover">
                        <div slot="header">{{ action }} 逻辑表达式</div>

                        <!-- 自动生成 + 手动可编辑 -->
                        <el-input v-model="logicExpr[action]" placeholder="例如: Limit1 && Limit2" clearable
                            style="margin-bottom:10px" />

                        <!-- 拖拽逻辑编辑器 -->
                        <div class="logic-editor">
                            <div class="drag-area">
                                <div class="section">
                                    <h4>Limit 点位</h4>
                                    <draggable v-model="limits" group="logic" class="drag-list" :clone="cloneLimit">
                                        <div v-for="l in limits" :key="l.id" class="drag-item">{{ l.name }}</div>
                                    </draggable>
                                </div>

                                <div class="section">
                                    <h4>逻辑拼接</h4>
                                    <draggable v-model="logicNodes[action]" group="logic" class="drop-zone">
                                        <div v-for="(node, i) in logicNodes[action]" :key="i" class="node">
                                            {{ node.label }}
                                        </div>
                                    </draggable>
                                </div>

                                <div class="section">
                                    <h4>运算符</h4>
                                    <draggable v-model="operators" group="logic" class="drag-list" :clone="cloneOp">
                                        <div v-for="op in operators" :key="op.value" class="drag-item">
                                            {{ op.label }}
                                        </div>
                                    </draggable>
                                </div>
                            </div>
                        </div>

                        <!-- 自动生成表达式 -->
                        <div style="margin-top:10px; font-size: 13px;">
                            <b>生成表达式：</b> {{ generatedExpr[action] }}
                        </div>
                    </el-card>
                </el-col>
            </el-row>
        </el-main>
    </el-container>
</template>

<script>
import draggable from "vuedraggable";

export default {
    components: { draggable },
    data() {
        return {
            actions: ["Valve_A", "Valve_B", "Valve_C"],
            limits: [
                { id: 1, name: "Limit1" },
                { id: 2, name: "Limit2" },
                { id: 3, name: "Limit3" }
            ],
            matrix: {
                1: { Valve_A: false, Valve_B: false, Valve_C: false },
                2: { Valve_A: false, Valve_B: false, Valve_C: false },
                3: { Valve_A: false, Valve_B: false, Valve_C: false }
            },
            logicExpr: {
                Valve_A: "",
                Valve_B: "",
                Valve_C: ""
            },
            logicNodes: {
                Valve_A: [],
                Valve_B: [],
                Valve_C: []
            },
            generatedExpr: {
                Valve_A: "",
                Valve_B: "",
                Valve_C: ""
            },
            operators: [
                { value: "&&", label: "AND" },
                { value: "||", label: "OR" },
                { value: "!", label: "NOT" }
            ]
        };
    },
    methods: {
        updateExpr(action) {
            // 根据勾选框自动生成基础表达式
            const checkedLimits = this.limits
                .filter(l => this.matrix[l.id][action])
                .map(l => l.name);
            this.logicExpr[action] = checkedLimits.join(" && ");
        },
        cloneLimit(limit) {
            return { label: limit.name, type: "limit" };
        },
        cloneOp(op) {
            return { label: op.label, value: op.value, type: "op" };
        }
    },
    watch: {
        logicNodes: {
            deep: true,
            handler(val) {
                for (let act in val) {
                    this.generatedExpr[act] = val[act]
                        .map(n => (n.value ? n.value : n.label))
                        .join(" ");
                }
            }
        }
    }
};
</script>

<style>
.drag-area {
    display: flex;
    justify-content: space-between;
}

.section {
    width: 30%;
}

.drag-list,
.drop-zone {
    min-height: 60px;
    border: 1px dashed #aaa;
    padding: 5px;
}

.drag-item,
.node {
    border: 1px solid #ccc;
    margin: 4px;
    padding: 6px;
    background: #f9f9f9;
    text-align: center;
    cursor: grab;
}
</style>
