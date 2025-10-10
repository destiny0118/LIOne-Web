<template>
    <el-container>
        <el-header style="font-size: 20px; font-weight: bold">
            软件需求管理平台
        </el-header>

        <el-main>
            <!-- 软件需求配置 -->
            <el-card shadow="hover" class="mb-3">
                <div slot="header" class="card-header">
                    <i class="el-icon-s-operation" style="margin-right:8px;color:#409EFF;"></i>
                    <span class="header-title">软件需求配置</span>
                </div>
                <el-form :model="Requirement" label-width="100px">
                    <el-row :gutter="20">
                        <el-col :span="5">
                            <el-form-item label="机台编号">
                                <el-input v-model="Requirement.machineID" placeholder="请输入机台编号"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="LEES编号">
                                <el-input v-model="Requirement.leesCode" placeholder="请输入LEES编号"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="需求名称">
                                <el-input v-model="Requirement.title" placeholder="请输入需求名称"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="重要程度">
                                <el-input v-model="Requirement.priority" placeholder="请选择优先级"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row :gutter="20">
                        <el-col :span="5">
                            <el-form-item label="开发">
                                <el-input v-model="Requirement.developerName" placeholder="开发人员姓名"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="测试">
                                <el-input v-model="Requirement.testerName" placeholder="测试人员姓名"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="上机测试">
                                <el-input v-model="Requirement.uaTesterName" placeholder="上机测试人员"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="现场验证">
                                <el-input v-model="Requirement.onsiteTesterName" placeholder="现场验证人员"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row :gutter="20" class="action-row">
                        <el-col :span="5">
                            <el-form-item label="仓库">
                                <el-select v-model="Requirement.gitRepo" placeholder="选择仓库" filterable allow-create
                                    default-first-option @change="onRepoChange">
                                    <el-option v-for="r in repoList" :key="r.id" :label="r.name" :value="r.id" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5">
                            <el-form-item label="分支">
                                <el-select v-model="Requirement.gitBranch" placeholder="选择分支">
                                    <el-option v-for="b in branchList" :key="b" :label="b" :value="b" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="3" class="flex-end">
                            <el-button type="primary" @click="saveRequirement">保存配置</el-button>
                            <!-- <el-button type="success" @click="testConnection">测试连接</el-button> -->
                        </el-col>
                    </el-row>
                </el-form>
            </el-card>

        </el-main>
    </el-container>
</template>

<script>
import { requirementAddOrUpdate, requirementQuery, updateStep } from '@/api/requirement'

export default {
    data() {
        return {
            Requirement: {
                machineID: '',
                leesCode: '',
                title: '',
                priority: '',
                gitRepo: '',
                gitBranch: '',
                developerName: '',
                testerName: '',
                uaTesterName: '',
                onsiteTesterName: '',
                creatorID: 1,
                creatorName: 'yyg'
            },
        }
    }
}
</script>
