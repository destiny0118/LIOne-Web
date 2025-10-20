import request from '@/utils/request'

export function ioTableInsert(data) {
    return request({
        url: '/ioconfig/ioTableInsert',
        method: 'post',
        data: data
    })
}

export function ioTableQuery(params) {
    return request({
        url: '/ioconfig/ioTableQuery',
        method: 'get',
        params: params
    })
}