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

export function valveIslandInsert(data) {
    return request({
        url: '/ioconfig/valveIslandInsert',
        method: 'post',
        data: data
    })
}

export function valveIslandQuery(params) {
    return request({
        url: '/ioconfig/valveIslandQuery',
        method: 'get',
        params: params
    })
}


export function ioDefine(data) {
    return request({
        url: '/ioconfig/IODefine',
        method: 'post',
        data: data,
        responseType: 'blob'
    })
}