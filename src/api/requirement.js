import request from '@/utils/request'
export function requirementAddOrUpdate(data) {
    return request({
        url: '/requirement/addOrUpdate',
        method: 'post',
        data: data
    })
}

export function requirementQuery(params) {
    return request({
        url: 'requirement/query',
        method: 'get',
        params: params
    })
}

export function updateStep(params) {
    return request({
        url: 'requirement/updateStep',
        method: 'get',
        params: params
    })
}