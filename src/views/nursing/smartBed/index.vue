<template>
  <div class="min-h content-layout">
    <div class="bg-wt">
    <template v-if="tabData.length > 0">
  <SwitchBar
    ref="tabBar"
    :data="tabData"
    :route-type="routeType"
    @change-id="getFloorId"
  />

  <HouseList
    :key="floorId"
    :floorId="floorId"
    :base-data="roomVoList"
    :floor-data="tabData"
    :route-type="routeType"
  />
</template>

<el-empty
  v-else
  description="暂无绑定房间或床位的智能设备"
/>
    <!-- end -->
  </div>
  </div>
</template>
<script setup>
import useUserStore from '@/store/modules/user'
// 接口
import { listAllDeviceFloor,getRoomBedDeviceList } from '@/api/nursing/floor'
// 组件
// tab切换
import SwitchBar from '@/components/switchBar/switchBartop.vue'

// 房型列表
import HouseList from './components/List.vue'
// ------定义变量------
const route = useRoute() // 获取局部
const userStore = useUserStore()
// 楼层变量
const tabBar = ref(null) // 楼层的ref
const tabData = ref([]) // 定义tab切换数据
const roomVoList = ref([])
const floorId = ref('') // 楼层id
const floorIndex = ref(null)
// 房间变量
const routeType = ref(null)
// 获取全部数据
const allData = ref([])
const timerId = ref(null)
onUnmounted(() => {
  clearInterval(timerId.value)
})
// 默认加载数据
onMounted(() => {
  if (route.query.type !== undefined) {
    routeType.value = route.query.type
  }
  getAllFloorList()
})
// ------定义方法------
// 获取楼层数据
// 获取楼层数据
const getAllFloorList = async () => {
  const res = await listAllDeviceFloor()

  if (res.code !== 200) {
    return
  }

  tabData.value = res.data || []
  allData.value = tabData.value

  // 空楼层保护：没有绑定固定设备的楼层
  if (tabData.value.length === 0) {
    floorId.value = ''
    userStore.floorId = ''
    roomVoList.value = []
    return
  }

  // 当前没有楼层ID，或者原楼层已经不在最新楼层列表中
  const floorStillExists = tabData.value.some(
    item => String(item.id) === String(floorId.value)
  )

  if (!floorStillExists) {
    floorId.value = tabData.value[0].id
  }

  userStore.floorId = floorId.value
  await getList()
}
// 根据不同的楼层id楼层信息
// 根据楼层ID查询房间、床位和设备信息
const getList = async () => {
  // 没有楼层ID时，绝不能发送请求
  if (
    floorId.value === '' ||
    floorId.value === null ||
    floorId.value === undefined
  ) {
    roomVoList.value = []
    return
  }

  const res = await getRoomBedDeviceList(floorId.value)

  if (res.code === 200) {
    roomVoList.value = res.data || []
  }
}
// 获取楼层id
// 获取楼层ID
const getFloorId = async (id, i) => {
  if (id === '' || id === null || id === undefined) {
    return
  }
  floorId.value = id
  userStore.floorId = id
  floorIndex.value = i

  await getList()
}
</script>
<style lang="less" src="./../floor/index.scss"></style>
<style lang="scss" scoped>
.smartBed {
  min-height: calc(100vh - 130px);
}
</style>
