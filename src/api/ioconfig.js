import request from '@/utils/request'

export function ioTableInsert(data) {
    return request({
        url: '/ioconfig/ioTableInsert',
        method: 'post',
        data: data
    })
}