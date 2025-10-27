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

export function interlockTableInsert(data) {
    return request({
        url: '/ioconfig/interlockTableInsert',
        method: 'post',
        data: data
    })
}

export function interlockTableQuery(params) {
    return request({
        url: '/ioconfig/interlockTableQuery',
        method: 'get',
        params: params
    })
}