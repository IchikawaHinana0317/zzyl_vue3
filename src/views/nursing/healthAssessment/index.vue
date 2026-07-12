<template>
  <div class="app-container">
    <el-form
      ref="queryRef"
      :model="queryParams"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="老人姓名" prop="elderName">
        <el-input
          v-model="queryParams.elderName"
          placeholder="请输入老人姓名"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>

      <el-form-item label="身份证号" prop="idCard">
        <el-input
          v-model="queryParams.idCard"
          placeholder="请输入身份证号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>

      <el-form-item
        label="入住情况"
        prop="admissionStatus"
        style="width: 200px"
      >
        <el-select
          v-model="queryParams.admissionStatus"
          placeholder="请选择入住情况"
          clearable
        >
          <el-option
            v-for="dict in admission_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button
          type="primary"
          icon="Search"
          @click="handleQuery"
        >
          搜索
        </el-button>

        <el-button
          icon="Refresh"
          @click="resetQuery"
        >
          重置
        </el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="newBtn mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
        >
          上传体检报告
        </el-button>
      </el-col>
    </el-row>

    <el-table
      v-loading="loading"
      :data="healthAssessmentList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        label="序号"
        align="center"
        type="index"
        width="55"
      />

      <el-table-column
        label="老人姓名"
        align="center"
        prop="elderName"
        width="180"
      />

      <el-table-column
        label="身份证号"
        align="center"
        prop="idCard"
        width="180"
      />

      <el-table-column
        label="健康评分"
        align="center"
        prop="healthScore"
      />

      <el-table-column
        label="建议入住"
        align="center"
        prop="suggestionForAdmission"
      >
        <template #default="scope">
          {{
            scope.row.suggestionForAdmission === 0
              ? '建议'
              : '不建议'
          }}
        </template>
      </el-table-column>

      <el-table-column
        label="推荐护理等级"
        align="center"
        prop="nursingLevelName"
        width="180"
      />

      <el-table-column
        label="入住情况"
        align="center"
        prop="admissionStatus"
      >
        <template #default="scope">
          {{
            scope.row.admissionStatus === 0
              ? '已入住'
              : '未入住'
          }}
        </template>
      </el-table-column>

      <el-table-column
        label="总检日期"
        align="center"
        prop="totalCheckDate"
        width="180"
      />

      <el-table-column
        label="评估时间"
        align="center"
        prop="assessmentTime"
        width="180"
      >
        <template #default="scope">
          <span>
            {{
              parseTime(
                scope.row.assessmentTime,
                '{y}-{m}-{d}'
              )
            }}
          </span>
        </template>
      </el-table-column>

      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            icon="ZoomIn"
            @click="handleUpdate(scope.row)"
          >
            查看
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 上传体检报告对话框 -->
    <el-dialog
      title="上传体检报告"
      v-model="open"
      width="600px"
      append-to-body
      :close-on-click-modal="!updateLoading"
      :close-on-press-escape="!updateLoading"
      @close="cancel"
    >
      <div>
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="120px"
        >
          <el-form-item
            label="老人姓名："
            prop="elderName"
          >
            <el-input
              v-model="form.elderName"
              maxlength="10"
              show-word-limit
              placeholder="请输入老人姓名"
              :disabled="updateLoading"
            />
          </el-form-item>

          <el-form-item
            label="老人身份证号："
            prop="idCard"
          >
            <el-input
              v-model="form.idCard"
              maxlength="18"
              show-word-limit
              placeholder="请先输入身份证号，再上传报告"
              :disabled="updateLoading || pdfUrlfileList.length > 0"
            />
          </el-form-item>

          <el-form-item
            label="体检单位："
            prop="physicalExamInstitution"
          >
            <el-input
              v-model="form.physicalExamInstitution"
              maxlength="30"
              show-word-limit
              placeholder="请输入体检机构"
              :disabled="updateLoading"
            />
          </el-form-item>

          <el-form-item
            label="体检报告："
            prop="physicalReportUrl"
          >
            <el-upload
              ref="pdfUrl"
              v-model:file-list="pdfUrlfileList"
              :action="pdfUrlAction"
              :headers="headers"
              :data="uploadData"
              accept=".pdf,application/pdf"
              :limit="1"
              :auto-upload="true"
              :multiple="false"
              :disabled="updateLoading"
              :on-success="handleSuccess"
              :on-error="handleUploadError"
              :on-remove="handleRemove"
              :before-upload="pdfUrlBeforeUpload"
              :on-exceed="handleExceed"
            >
              <el-button
                size="small"
                type="primary"
                :disabled="updateLoading"
              >
                点击上传
              </el-button>

              <template #tip>
                <div class="fontCol">
                  仅支持文字型 PDF，文件大小不超过 20MB；
                  请先填写合法身份证号。
                </div>
              </template>
            </el-upload>
          </el-form-item>

          <el-alert
            v-if="form.taskId"
            title="体检报告已解析，可以开始智能评估"
            type="success"
            :closable="false"
            show-icon
          />

          <div v-if="updateLoading" class="update">
            <div class="updateLoad">
              <div class="bigBg"></div>
              <div class="smallBg"></div>

              <div class="textInfo">
                <p class="text">AI</p>
                <p>分析中...</p>
              </div>
            </div>
          </div>
        </el-form>
      </div>

      <template #footer>
        <div class="dialog-footer">
          <el-button
            type="primary"
            :loading="updateLoading"
            :disabled="!form.taskId"
            @click="submitForm"
          >
            {{ updateLoading ? '智能分析中' : '开始智能分析' }}
          </el-button>

          <el-button
            :disabled="updateLoading"
            @click="cancel"
          >
            取消
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="HealthAssessment">
import { genFileId } from 'element-plus';

import {
  listHealthAssessment,
  addHealthAssessment,
} from '@/api/nursing/healthAssessment';

import { getToken } from '@/utils/auth';
import { isCardID } from '@/utils/validate';

const { proxy } = getCurrentInstance();

const { admission_status } =
  proxy.useDict('admission_status');

const healthAssessmentList = ref([]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);

const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);

const updateLoading = ref(false);

const formRef = ref();
const queryRef = ref();
const pdfUrl = ref();
const pdfUrlfileList = ref([]);

/**
 * 上传地址。
 *
 * 如果项目配置了 VITE_APP_BASE_API，
 * 更推荐改为：
 *
 * `${import.meta.env.VITE_APP_BASE_API}/nursing/healthAssessment/upload`
 */
const pdfUrlAction =
  ref('/dev-api/nursing/healthAssessment/upload');

const headers = {
  Authorization: `Bearer ${getToken()}`,
};

const data = reactive({
  form: {
    elderName: null,
    idCard: null,
    physicalExamInstitution: null,

    // 原始体检报告在 OSS 中的地址
    physicalReportUrl: null,

    // 本次上传和分析任务的唯一标识
    taskId: null,
  },

  queryParams: {
    pageNum: 1,
    pageSize: 10,
    elderName: null,
    idCard: null,
    admissionStatus: null,
  },

  rules: {
    elderName: [
      {
        required: true,
        message: '请输入老人姓名',
        trigger: 'blur',
      },
    ],

    idCard: [
      {
        required: true,
        message: '请输入老人身份证号',
        trigger: 'blur',
      },
      {
        validator: isCardID,
        message: '身份证格式错误，请重新输入',
        trigger: 'blur',
      },
    ],

    physicalExamInstitution: [
      {
        required: true,
        message: '请输入体检单位',
        trigger: 'blur',
      },
    ],

    physicalReportUrl: [
      {
        required: true,
        message: '请上传体检报告',
        trigger: 'change',
      },
    ],
  },
});

const { queryParams, form, rules } = toRefs(data);

/**
 * el-upload 提交给后端的附加表单参数。
 */
const uploadData = computed(() => ({
  idCardNo: form.value.idCard || '',
}));

/** 查询健康评估列表 */
function getList() {
  loading.value = true;

  listHealthAssessment(queryParams.value)
    .then((response) => {
      healthAssessmentList.value = response.rows;
      total.value = response.total;
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 打开上传弹窗 */
function handleAdd() {
  reset();
  open.value = true;
}

/** 进入详情页 */
function handleUpdate(row) {
  proxy.$router.push({
    path: '/enterQuit/healthDetails',
    query: {
      id: row.id,
    },
  });
}

/** 关闭弹窗 */
function cancel() {
  if (updateLoading.value) {
    return;
  }

  open.value = false;
  reset();
}

/** 重置上传表单 */
function reset() {
  form.value = {
    elderName: null,
    idCard: null,
    physicalExamInstitution: null,
    physicalReportUrl: null,
    taskId: null,
  };

  pdfUrlfileList.value = [];

  nextTick(() => {
    formRef.value?.clearValidate();
    pdfUrl.value?.clearFiles();
  });
}

/** 搜索 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}

/** 重置搜索条件 */
function resetQuery() {
  queryRef.value?.resetFields();
  handleQuery();
}

/** 表格选择 */
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.id);
  single.value = selection.length !== 1;
  multiple.value = selection.length === 0;
}

/**
 * 上传前校验。
 */
const pdfUrlBeforeUpload = async (file) => {
  // 先单独校验身份证号
  try {
    await formRef.value.validateField('idCard');
  } catch (error) {
    proxy.$modal.msgWarning(
      '请先填写合法的身份证号，再上传体检报告'
    );
    return false;
  }

  const fileName = file.name?.toLowerCase() || '';

  const isPdf =
    file.type === 'application/pdf' ||
    fileName.endsWith('.pdf');

  if (!isPdf) {
    proxy.$modal.msgError(
      '只允许上传 PDF 格式的体检报告'
    );
    return false;
  }

  const isLt20M =
    file.size / 1024 / 1024 <= 20;

  if (!isLt20M) {
    proxy.$modal.msgError(
      '体检报告不能超过 20MB'
    );
    return false;
  }

  // 新文件上传前清空旧任务信息
  form.value.taskId = null;
  form.value.physicalReportUrl = null;

  return true;
};

/**
 * 超过一个文件时，用新文件替换旧文件。
 */
const handleExceed = (files) => {
  pdfUrl.value?.clearFiles();

  const file = files[0];
  file.uid = genFileId();

  pdfUrl.value?.handleStart(file);
  pdfUrl.value?.submit();
};

/**
 * 上传并解析成功。
 */
const handleSuccess = (res) => {
  if (!res || res.code !== 200) {
    form.value.taskId = null;
    form.value.physicalReportUrl = null;
    pdfUrlfileList.value = [];

    proxy.$modal.msgError(
      res?.msg || '体检报告上传失败'
    );
    return;
  }

  if (!res.taskId || !res.url) {
    form.value.taskId = null;
    form.value.physicalReportUrl = null;
    pdfUrlfileList.value = [];

    proxy.$modal.msgError(
      '上传接口未返回 taskId 或文件地址'
    );
    return;
  }

  form.value.taskId = res.taskId;
  form.value.physicalReportUrl = res.url;

  formRef.value?.validateField(
    'physicalReportUrl'
  );

  proxy.$modal.msgSuccess(
    `上传并解析成功，报告文本将在 ${res.expireMinutes || 30} 分钟后过期`
  );
};

/** 上传网络异常 */
const handleUploadError = (error) => {
  console.error('体检报告上传失败：', error);

  form.value.taskId = null;
  form.value.physicalReportUrl = null;
  pdfUrlfileList.value = [];

  proxy.$modal.msgError(
    '体检报告上传失败，请稍后重试'
  );
};

/** 删除已上传文件 */
const handleRemove = () => {
  form.value.physicalReportUrl = null;
  form.value.taskId = null;

  formRef.value?.validateField(
    'physicalReportUrl'
  );
};

/**
 * 开始智能分析。
 *
 * form 中会包含：
 * elderName
 * idCard
 * physicalExamInstitution
 * physicalReportUrl
 * taskId
 */
function submitForm() {
  formRef.value.validate(async (valid) => {
    if (!valid) {
      return;
    }

    if (!form.value.taskId) {
      proxy.$modal.msgWarning(
        '报告解析任务已不存在，请重新上传体检报告'
      );
      return;
    }

    updateLoading.value = true;

    try {
      const requestData = {
        elderName: form.value.elderName,
        idCard: form.value.idCard,
        physicalExamInstitution:
          form.value.physicalExamInstitution,

        physicalReportUrl:
          form.value.physicalReportUrl,

        taskId: form.value.taskId,
      };

      const res =
        await addHealthAssessment(requestData);

      if (res.code !== 200) {
        proxy.$modal.msgError(
          res.msg || '智能评估失败'
        );
        return;
      }

      proxy.$modal.msgSuccess(
        '健康评估生成成功'
      );

      open.value = false;
      reset();

      proxy.$router.push({
        path: '/enterQuit/healthDetails',
        query: {
          id: res.data,
        },
      });
    } catch (error) {
      console.error('智能健康评估失败：', error);

      proxy.$modal.msgError(
        error?.msg ||
          error?.message ||
          '智能评估失败，请稍后重试'
      );
    } finally {
      updateLoading.value = false;
    }
  });
}

getList();
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.module.scss';

.fontCol {
  margin-top: 6px;
  color: #909399;
  line-height: 20px;
}

.update {
  position: absolute;
  width: 100%;
  height: 80%;
  top: 0;
  left: 0;
  background: rgba(#fff, 0.8);
  z-index: 10;

  .updateLoad {
    width: 300px;
    height: 300px;
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translate(-50%, -50%);

    .bigBg {
      background: url(@/assets/images/bigbg.png)
        no-repeat;
      background-size: contain;
      width: 300px;
      height: 300px;
      position: absolute;
      animation: animationRight 5s infinite linear;
      top: 0;
    }

    .smallBg {
      background: url(@/assets/images/smallbg.png)
        no-repeat;
      background-size: contain;
      width: 300px;
      height: 300px;
      position: absolute;
      animation: animationLeft 3s infinite linear;
      top: 0;
    }

    .textInfo {
      position: absolute;
      left: 51%;
      top: 52%;
      transform: translate(-50%, -50%);
      color: $--color-link;
      line-height: 28px;
      text-align: center;

      .text {
        margin: 0;
        font-size: 46px;
        font-weight: 600;
      }
    }
  }
}

@keyframes animationRight {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@keyframes animationLeft {
  from {
    transform: rotate(360deg);
  }

  to {
    transform: rotate(0deg);
  }
}
</style>