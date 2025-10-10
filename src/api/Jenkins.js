import request from '@/utils/request'

export function queryIPConfig(params) {
    return request({
        url: '/jenkins/IPConfig/query',
        method: 'get',
        params: params
    })
}

export function addOrUpdate(data) {
    return request({
        url: '/jenkins/IPConfig/addOrUpdate',
        method: 'post',
        data: data
    })
}


export function buildProject(data) {
    return request({
        url: 'jenkins/build',
        method: 'post',
        data: data
    })
}

export function getBuildNumber(params) {
    return request({
        url: 'jenkins/getBuildNumber',
        method: 'get',
        params: params
    })
}

export function getBuildStatus(params) {
    return request({
        url: 'jenkins/getBuildStatus',
        method: "get",
        params: params
    })
}


export function getLogs(params) {
    return request({
        url: 'jenkins/getLogs',
        method: 'get',
        params: params
    })
}

export function queryStatus(params) {
    return request({
        url: 'jenkins/queryStatus',
        method: 'get',
        params: params
    })
}