<template>
  <div class="detail-base">
    <!-- 基本信息 -->
    <div ref="mainHeight" class="bg-wt">
      <el-card header="基本信息">
        <div class="info-block">
          <div class="info-item">
            <h1 class="label-wt">老人姓名：</h1>
            <span>{{ baseData.elderName }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">老人身份证号：</h1>
            <span>{{ baseData.idCard }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt">出生日期：</h1>
            <span>{{ baseData.birthDate }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">年龄：</h1>
            <span>{{ baseData.age }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt">性别：</h1>
            <span>{{ getGenderText(baseData.gender) }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">体检机构：</h1>
            <span>{{ baseData.physicalExamInstitution }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt">总检日期：</h1>
            <span>{{ baseData.totalCheckDate }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">体检报告：</h1>
            <span>
              {{ baseData.elderName }}的体检报告.pdf

              <i v-if="baseData.physicalReportUrl">
                <a
                  class="font-bt"
                  :href="baseData.physicalReportUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  查看
                </a>
              </i>

              <span v-else class="empty-text">暂无报告</span>
            </span>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 体检总结 -->
    <div ref="mainHeight" class="bg-wt mt-24">
      <el-card header="体检总结">
        <div class="info-block">
          <div class="info-item">
            <h1 class="label-wt">健康评分：</h1>
            <span>{{ baseData.healthScore }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">风险等级：</h1>
            <el-tag :type="getSeverityTagType(baseData.riskLevel)">
              {{ getSeverityText(baseData.riskLevel) }}
            </el-tag>
          </div>

          <div class="info-item">
            <h1 class="label-wt">建议入住：</h1>
            <span>{{ getAdmissionSuggestionText(baseData.suggestionForAdmission) }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">推荐等级：</h1>
            <span>{{ baseData.nursingLevelName }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt">入住情况：</h1>
            <span>{{ getAdmissionStatusText(baseData.admissionStatus) }}</span>
          </div>

          <div class="info-item">
            <h1 class="label-wt-long">评估时间：</h1>
            <span>{{ baseData.assessmentTime }}</span>
          </div>

          <div class="info-item startTop">
            <h1 class="label-wt-long">分析报告：</h1>
            <span>
              {{ baseData.elderName }}的分析报告.pdf

              <i v-if="baseData.analysisReportUrl">
                <a
                  class="font-bt"
                  :href="baseData.analysisReportUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  查看
                </a>
              </i>

              <span v-else class="empty-text">暂无报告</span>
            </span>
          </div>

          <div class="info-item startTop">
            <h1 class="label-wt">报告总结：</h1>
            <span>{{ baseData.reportSummary }}</span>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 疾病风险 -->
    <div ref="mainHeight" class="bg-wt mt-24">
      <el-card header="疾病风险">
        <div class="echartsBox">
          <!-- 不同年龄人群健康指数分布 -->
          <AgeDistribution :baseData="baseData" />

          <!-- 不同系统健康指数分布 -->
          <SystemDistribution :systemScore="systemScore" />
        </div>
      </el-card>
    </div>

    <!-- 异常分析 -->
    <div ref="mainHeight" class="bg-wt mt-24">
      <el-card header="异常分析">
        <el-table
          :data="abnormalAnalysis"
          style="width: 100%"
          empty-text="暂无异常数据"
        >
          <!-- 展开详情 -->
          <el-table-column type="expand">
            <template #default="props">
              <div class="tableCon">
                <div class="item">
                  <span class="item-label">异常解读：</span>
                  {{ props.row.interpret || '暂无解读' }}
                </div>

                <div class="item">
                  <span class="item-label">AI建议：</span>
                  {{ props.row.advice || '暂无建议' }}
                </div>

                <div class="item">
                  <span class="item-label">判断依据：</span>

                  <el-tag
                    size="small"
                    :type="getEvidenceTagType(props.row.evidenceSufficient)"
                  >
                    {{ getEvidenceText(props.row.evidenceSufficient) }}
                  </el-tag>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column
            label="结论"
            prop="conclusion"
            min-width="150"
          />

          <el-table-column
            label="项目名称"
            prop="examinationItem"
            min-width="160"
          />

          <el-table-column
            label="检查结果"
            prop="result"
            min-width="150"
          />

          <el-table-column
            label="参考值"
            prop="referenceValue"
            min-width="140"
          />

          <el-table-column
            label="单位"
            prop="unit"
            width="100"
          />

          <el-table-column
            label="风险程度"
            width="120"
            align="center"
          >
            <template #default="{ row }">
              <el-tag :type="getSeverityTagType(row.severity)">
                {{ getSeverityText(row.severity) }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { getHealthAssessment } from '@/api/nursing/healthAssessment';

import AgeDistribution from './components/AgeDistribution.vue';
import SystemDistribution from './components/SystemDistribution.vue';

const route = useRoute();

const baseData = ref({});
const abnormalAnalysis = ref([]);
const diseaseRisk = ref({});
const systemScore = ref({});

onMounted(() => {
  const id = route.query.id;

  if (id) {
    getDetailsData(id);
  }
});

/**
 * 获取健康评估详情
 */
const getDetailsData = async (id) => {
  try {
    const res = await getHealthAssessment(id);

    baseData.value = res.data || {};

    abnormalAnalysis.value = parseJsonSafely(
      baseData.value.abnormalAnalysis,
      []
    );

    diseaseRisk.value = parseJsonSafely(
      baseData.value.diseaseRisk,
      {}
    );

    systemScore.value = parseJsonSafely(
      baseData.value.systemScore,
      {}
    );
  } catch (error) {
    console.error('获取健康评估详情失败：', error);

    baseData.value = {};
    abnormalAnalysis.value = [];
    diseaseRisk.value = {};
    systemScore.value = {};
  }
};

/**
 * 安全解析 JSON。
 *
 * 避免数据库字段为 null、空字符串或非法 JSON 时，
 * JSON.parse 直接导致详情页报错。
 */
const parseJsonSafely = (value, defaultValue) => {
  if (value === null || value === undefined || value === '') {
    return defaultValue;
  }

  // 后端如果已经返回对象或数组，不再重复解析
  if (typeof value !== 'string') {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    console.error('JSON 解析失败：', value, error);
    return defaultValue;
  }
};

/**
 * 总体风险等级和单项异常 severity 共用这一套转换。
 */
const getSeverityText = (severity) => {
  const severityMap = {
    healthy: '健康',
    caution: '提示',
    risk: '风险',
    danger: '危险',
    severeDanger: '严重危险',
  };

  return severityMap[severity] || '未知';
};

const getSeverityTagType = (severity) => {
  const tagTypeMap = {
    healthy: 'success',
    caution: 'warning',
    risk: 'warning',
    danger: 'danger',
    severeDanger: 'danger',
  };

  return tagTypeMap[severity] || 'info';
};

/**
 * 证据充分性展示。
 *
 * undefined 表示旧数据中没有 evidenceSufficient 字段。
 */
const getEvidenceText = (evidenceSufficient) => {
  if (evidenceSufficient === true) {
    return '依据充分';
  }

  if (evidenceSufficient === false) {
    return '依据不足';
  }

  return '未评估';
};

const getEvidenceTagType = (evidenceSufficient) => {
  if (evidenceSufficient === true) {
    return 'success';
  }

  if (evidenceSufficient === false) {
    return 'warning';
  }

  return 'info';
};

const getGenderText = (gender) => {
  const genderMap = {
    0: '男',
    1: '女',
  };

  return genderMap[gender] || '未知';
};

const getAdmissionSuggestionText = (value) => {
  if (value === 0) {
    return '建议';
  }

  if (value === 1) {
    return '不建议';
  }

  return '未评估';
};

const getAdmissionStatusText = (value) => {
  if (value === 0) {
    return '已入住';
  }

  if (value === 1) {
    return '未入住';
  }

  return '未知';
};
</script>

<style lang="scss" scoped>
:deep(.monitorContainer) {
  width: 100%;
  height: 400px;

  & > div {
    &:first-child {
      width: 100% !important;

      & > canvas {
        width: 100% !important;
      }
    }
  }
}

.echartsBox {
  display: flex;
}

.tableCon {
  padding: 12px 40px;
  line-height: 28px;

  .item {
    margin-bottom: 8px;
    word-break: break-all;
  }

  .item-label {
    font-weight: 600;
  }
}

.empty-text {
  margin-left: 8px;
  color: #909399;
}
</style>