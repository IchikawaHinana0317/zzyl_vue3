import request from '@/utils/request'

// 查询护理计划列表
export function listPlan(query) {
  return request({
    url: '/nursing/plan/list',
    method: 'get',
    params: query
  })
}

// 查询护理计划详细
export function getPlan(id) {
  return request({
    url: '/nursing/plan/' + id,
    method: 'get'
  })
}

// 新增护理计划
export function addPlan(data) {
  return request({
    url: '/nursing/plan',
    method: 'post',
    data: data
  })
}

// 修改护理计划
export function updatePlan(data) {
  return request({
    url: '/nursing/plan',
    method: 'put',
    data: data
  })
}

// 删除护理计划
export function delPlan(id) {
  return request({
    url: '/nursing/plan/' + id,
    method: 'delete'
  })
}

// 查询未绑定护理计划
export function getAvailableNursingPlans() {
  return request({
    url: '/nursing/plan/available',
    method: 'get'
  })
}

// 查询未绑定护理计划以及当前等级绑定的计划
export function getAvailableNursingPlansByLevelId(levelId) {
  return request({
    url: '/nursing/plan/available/' + levelId,
    method: 'get'
  })
}