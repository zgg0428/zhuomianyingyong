import React from 'react'
import {
  Row,
  Col,
  Button,
  Modal,
  Form,
  Input,
  Tag,
  Space,
  message,
  Progress,
  Select,
  Tooltip,
  Dropdown,
  Segmented,
  Avatar
} from 'antd'
import {
  PlusOutlined,
  FolderOpenOutlined,
  FolderOutlined,
  MoreOutlined,
  SearchOutlined,
  ClockCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  ExportOutlined,
  ProjectOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  DashboardOutlined,
  CloseOutlined
} from '@ant-design/icons'

/* ------------------------------ 样式 ------------------------------ */
const PAGE_CSS = `
.pj-page{--pj-border:#e8ecf3;--pj-text:#101828;--pj-sub:#667085;padding:6px 4px 26px}
.pj-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:18px}
.pj-title{margin:0 0 6px;font-size:24px;font-weight:700;color:var(--pj-text);letter-spacing:.5px}
.pj-subtitle{font-size:13px;color:var(--pj-sub)}
.pj-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:18px}
.pj-stat{display:flex;align-items:center;gap:12px;padding:16px 18px;border-radius:14px;border:1px solid rgba(255,255,255,.65)}
.pj-stat-icon{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 6px 14px rgba(16,24,40,.06)}
.pj-stat-value{font-size:24px;font-weight:700;line-height:1.1}
.pj-stat-suffix{font-size:12px;font-weight:500;margin-left:2px;color:var(--pj-sub)}
.pj-stat-label{font-size:12px;color:var(--pj-sub);margin-top:4px}
.pj-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.pj-toolbar-right{display:flex;align-items:center;gap:10px}
.pj-grid{margin:0}
.pj-card{position:relative;background:#fff;border:1px solid var(--pj-border);border-radius:14px;padding:16px;transition:transform .18s,box-shadow .18s,border-color .18s;overflow:hidden;height:100%}
.pj-card::before{content:'';position:absolute;left:0;top:0;width:100%;height:3px;background:var(--tone);opacity:.9}
.pj-card:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(16,24,40,.10);border-color:#d6e0f0}
.pj-card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.pj-card-top-right{display:flex;align-items:center;gap:2px}
.pj-stage-tag{margin:0;background:#f4f6fb;color:#475467;border:none;border-radius:6px;font-size:12px;padding:0 8px;line-height:22px}
.pj-status-dot{display:inline-flex;align-items:center;gap:5px;font-size:12px;padding:2px 9px;border-radius:20px;white-space:nowrap}
.pj-status-dot i{width:6px;height:6px;border-radius:50%;display:inline-block}
.pj-card-name{font-size:16px;font-weight:600;color:var(--pj-text);line-height:1.4;cursor:pointer;margin-bottom:4px}
.pj-card-name:hover{color:var(--tone)}
.pj-card-code{font-size:12px;color:var(--pj-sub);display:flex;align-items:center;gap:6px;letter-spacing:.3px}
.pj-card-path-icon{cursor:pointer;opacity:.7}
.pj-card-path-icon:hover{opacity:1;color:#2f6bff}
.pj-card-desc{font-size:12.5px;color:#475467;line-height:1.6;height:40px;overflow:hidden;margin:10px 0 14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.pj-card-desc.is-empty{color:#b3bccb}
.pj-progress-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--pj-sub);margin-bottom:2px}
.pj-progress-head b{font-size:13px}
.pj-card-foot{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:10px;border-top:1px dashed #edf0f5}
.pj-updated{font-size:12px;color:#98a2b3}
.pj-members{display:flex;align-items:center}
.pj-avatar{background:#e8eefc;color:#2f6bff;font-size:12px;font-weight:600;border:1px solid #fff;margin-left:-6px}
.pj-members>.pj-avatar:first-child{margin-left:0}
.pj-avatar-more{font-size:11px;color:#98a2b3;margin-left:6px}
.pj-empty{background:#fff;border:1px solid var(--pj-border);border-radius:16px;padding:64px 24px;text-align:center}
.pj-empty-art{position:relative;width:126px;height:88px;margin:0 auto 22px}
.pj-empty-card{position:absolute;width:76px;height:56px;border-radius:10px;border:1px solid #e4e9f2;background:#fff;box-shadow:0 8px 18px rgba(16,24,40,.06)}
.pj-empty-card-1{left:0;top:16px;transform:rotate(-11deg);background:#f7f9fd}
.pj-empty-card-2{right:0;top:16px;transform:rotate(11deg);background:#f7f9fd}
.pj-empty-card-3{left:50%;top:0;transform:translateX(-50%);background:linear-gradient(135deg,#eef4ff,#dce8ff);border-color:#d3e0ff}
.pj-empty-title{font-size:16px;font-weight:600;color:var(--pj-text);margin-bottom:8px}
.pj-empty-desc{font-size:13px;color:var(--pj-sub);margin-bottom:22px}
.pj-modal-head{display:flex;flex-direction:column;gap:4px}
.pj-modal-title{font-size:18px;font-weight:700;color:#101828}
.pj-modal-sub{font-size:12.5px;color:#667085;font-weight:400}
.pj-form{margin-top:18px}
.pj-form-section{margin-bottom:18px}
.pj-form-section-title{font-size:13px;font-weight:600;color:#344054;margin-bottom:10px;padding-left:9px;position:relative}
.pj-form-section-title::before{content:'';position:absolute;left:0;top:3px;width:3px;height:13px;border-radius:2px;background:#2f6bff}
.pj-form-tip{font-size:12px;color:#98a2b3;margin-top:8px;line-height:1.6}
.pj-form-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:8px;padding-top:16px;border-top:1px solid #f0f2f7}
@media (max-width:1100px){.pj-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.pj-stats{grid-template-columns:1fr}.pj-toolbar{flex-direction:column;align-items:stretch}.pj-toolbar-right{justify-content:space-between}}
`

/* --------------------- Electron 原生能力（带兜底） --------------------- */
const getBridge = () => {
  if (typeof window === 'undefined') return null
  return window.electronAPI || window.electron || window.api || null
}

const pickDirectory = async () => {
  const bridge = getBridge()
  if (!bridge) return null
  const fn =
    bridge.selectDirectory ||
    bridge.selectFolder ||
    bridge.chooseDirectory ||
    bridge.openDirectoryDialog ||
    bridge.showOpenDialog
  if (typeof fn !== 'function') return null
  try {
    const res = await fn.call(bridge)
    if (!res) return null
    if (typeof res === 'string') return res
    if (res.canceled) return null
    if (Array.isArray(res.filePaths) && res.filePaths.length) return res.filePaths[0]
    return res.path || res.filePath || res.dir || null
  } catch (err) {
    console.error('[Projects] 选择目录失败：', err)
    message.error('调用系统目录选择失败，请检查主进程 IPC 是否注册')
    return null
  }
}

const openDirectory = async (dir) => {
  if (!dir) {
    message.warning('这个项目还没绑定本地目录')
    return
  }
  const bridge = getBridge()
  const fn = bridge && (bridge.openPath || bridge.openDirectory || bridge.openFolder)
  if (typeof fn !== 'function') {
    message.info('当前环境未提供打开目录的接口')
    return
  }
  try {
    const res = await fn.call(bridge, dir)
    if (res && typeof res === 'object' && res.error) message.error(`打开失败：${res.error}`)
  } catch (err) {
    message.error('打开目录失败，请确认路径是否还存在')
  }
}

/* ------------------------ 数据兼容层 ------------------------ */
const STATUS_META = {
  running: { text: '进行中', hex: '#2f6bff', bg: '#eaf1ff' },
  done: { text: '已完成', hex: '#12b76a', bg: '#e8f9f0' },
  paused: { text: '已暂停', hex: '#f79009', bg: '#fff4e5' },
  archived: { text: '已归档', hex: '#98a2b3', bg: '#f2f4f7' }
}

const toStatusKey = (raw) => {
  const v = String(raw === undefined || raw === null ? '' : raw).toLowerCase()
  if (['done', 'finished', 'complete', 'completed', '已完成', '完成'].includes(v)) return 'done'
  if (['paused', 'stop', 'stopped', '暂停', '已暂停'].includes(v)) return 'paused'
  if (['archived', '归档', '已归档'].includes(v)) return 'archived'
  return 'running'
}

const toProgress = (raw) => {
  const n = Number(raw)
  if (!Number.isFinite(n) || n <= 0) return 0
  const v = n <= 1 ? n * 100 : n
  return Math.max(0, Math.min(100, Math.round(v)))
}

const STAGES = ['需求分析', '方案设计', '开发实施', '联调测试', '验收交付']

const normalizeProject = (item, index) => {
  const source = item && typeof item === 'object' ? item : {}
  const members = Array.isArray(source.members)
    ? source.members.map((m) => (typeof m === 'string' ? m : m.name || m.realName || '成员'))
    : []
  const owner = source.owner || source.manager || source.creator || source.leader || ''
  return {
    id: source.id || source.key || `project-${index}`,
    name: source.name || source.title || source.projectName || '未命名项目',
    code: source.code || source.no || source.projectNo || `PRJ-${String(index + 1).padStart(3, '0')}`,
    stage: source.stage || source.phase || '需求分析',
    status: toStatusKey(source.status),
    progress: toProgress(source.progress || source.percent),
    desc: source.desc || source.description || '',
    path: source.path || source.dir || source.folder || '',
    updatedAt: source.updatedAt || source.updateTime || source.updated_at || '',
    members: members.length ? members : owner ? [owner] : []
  }
}

/* ------------------------ 小部件 ------------------------ */
function StatCard({ icon, label, value, suffix, tone, toneBg }) {
  return (
    <div className="pj-stat" style={{ background: toneBg }}>
      <div className="pj-stat-icon" style={{ color: tone, background: 'rgba(255,255,255,0.85)' }}>
        {icon}
      </div>
      <div className="pj-stat-body">
        <div className="pj-stat-value" style={{ color: tone }}>
          {value}
          <span className="pj-stat-suffix">{suffix}</span>
        </div>
        <div className="pj-stat-label">{label}</div>
      </div>
    </div>
  )
}

/* ------------------------ 主组件 ------------------------ */
export default function Projects({ projectList = [], onProject }) {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [picking, setPicking] = React.useState(false)
  const [keyword, setKeyword] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState('all')
  const [sortBy, setSortBy] = React.useState('update')
  const [form] = Form.useForm()

  const projects = React.useMemo(() => {
    const list = Array.isArray(projectList) ? projectList : []
    return list.map(normalizeProject)
  }, [projectList])

  const stats = React.useMemo(() => {
    const total = projects.length
    const running = projects.filter((p) => p.status === 'running').length
    const done = projects.filter((p) => p.status === 'done').length
    const avg = total ? Math.round(projects.reduce((s, p) => s + p.progress, 0) / total) : 0
    return { total, running, done, avg }
  }, [projects])

  const visibleProjects = React.useMemo(() => {
    let list = projects
    if (statusFilter !== 'all') list = list.filter((p) => p.status === statusFilter)
    const kw = keyword.trim().toLowerCase()
    if (kw) list = list.filter((p) => `${p.name}${p.code}${p.stage}`.toLowerCase().includes(kw))
    const sorted = list.slice()
    if (sortBy === 'progress') sorted.sort((a, b) => b.progress - a.progress)
    else if (sortBy === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'))
    return sorted
  }, [projects, statusFilter, keyword, sortBy])

  const handleOpenModal = () => setIsModalOpen(true)

  const handleCloseModal = () => {
    setIsModalOpen(false)
    form.resetFields()
  }

  const handlePickDirectory = async () => {
    setPicking(true)
    try {
      const dir = await pickDirectory()
      if (dir) {
        form.setFieldsValue({ path: dir })
        message.success('已绑定本地目录')
      }
    } finally {
      setPicking(false)
    }
  }

  const handleSubmit = async () => {
    let values
    try {
      values = await form.validateFields()
    } catch (err) {
      return
    }
    setSubmitting(true)
    try {
      const payload = {
        name: values.name.trim(),
        code: values.code ? values.code.trim() : `PRJ-${String(projects.length + 1).padStart(3, '0')}`,
        stage: values.stage,
        status: 'running',
        progress: 0,
        desc: values.desc ? values.desc.trim() : '',
        path: values.path || '',
        updatedAt: new Date().toLocaleDateString('zh-CN'),
        members: []
      }
      if (typeof onProject === 'function') await onProject(payload, 'create')
      message.success(`项目「${payload.name}」已创建`)
      setIsModalOpen(false)
      form.resetFields()
    } finally {
      setSubmitting(false)
    }
  }

  const handleRemove = (project) => {
    Modal.confirm({
      title: `删除项目「${project.name}」？`,
      content: '删除后该项目的阶段记录和本地目录绑定都会移除，操作不可撤销。',
      okText: '确认删除',
      okButtonProps: { danger: true },
      cancelText: '再想想',
      onOk: () => {
        if (typeof onProject === 'function') onProject(project, 'delete')
      }
    })
  }

  const buildMenu = (project) => ({
    items: [
      {
        key: 'open',
        icon: <FolderOpenOutlined />,
        label: '打开本地目录',
        disabled: !project.path,
        onClick: () => openDirectory(project.path)
      },
      {
        key: 'detail',
        icon: <ExportOutlined />,
        label: '查看项目详情',
        onClick: () => message.info('详情抽屉待接入，可跳转到任务管理')
      },
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: '编辑项目信息',
        onClick: () => message.info('编辑功能待接入')
      },
      { type: 'divider' },
      {
        key: 'remove',
        icon: <DeleteOutlined />,
        label: '删除项目',
        danger: true,
        onClick: () => handleRemove(project)
      }
    ]
  })

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <div className="pj-page">
        <div className="pj-header">
          <div>
            <h2 className="pj-title">项目管理</h2>
            <div className="pj-subtitle">
              共 {stats.total} 个项目，{stats.running} 个正在推进，平均完成度 {stats.avg}%
            </div>
          </div>
          <Button type="primary" size="large" icon={<PlusOutlined />} onClick={handleOpenModal}>
            新建项目
          </Button>
        </div>

        <div className="pj-stats">
          <StatCard
            icon={<DashboardOutlined />}
            label="项目总数"
            value={stats.total}
            suffix="个"
            tone="#2f6bff"
            toneBg="linear-gradient(135deg,#eef4ff 0%,#e3ecff 100%)"
          />
          <StatCard
            icon={<SyncOutlined />}
            label="进行中"
            value={stats.running}
            suffix="个"
            tone="#f79009"
            toneBg="linear-gradient(135deg,#fff8ec 0%,#ffefd8 100%)"
          />
          <StatCard
            icon={<CheckCircleOutlined />}
            label="已完成"
            value={stats.done}
            suffix="个"
            tone="#12b76a"
            toneBg="linear-gradient(135deg,#edfbf3 0%,#dcf7e7 100%)"
          />
          <StatCard
            icon={<ProjectOutlined />}
            label="平均进度"
            value={stats.avg}
            suffix="%"
            tone="#7a5af8"
            toneBg="linear-gradient(135deg,#f4f0ff 0%,#e9e2ff 100%)"
          />
        </div>

        <div className="pj-toolbar">
          <Segmented
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { label: '全部', value: 'all' },
              { label: '进行中', value: 'running' },
              { label: '已完成', value: 'done' },
              { label: '已归档', value: 'archived' }
            ]}
          />
          <div className="pj-toolbar-right">
            <Input
              allowClear
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索项目名称 / 编号 / 阶段"
              prefix={<SearchOutlined style={{ color: '#98a2b3' }} />}
              style={{ width: 240 }}
            />
            <Select
              value={sortBy}
              onChange={setSortBy}
              style={{ width: 136 }}
              options={[
                { label: '默认排序', value: 'update' },
                { label: '按进度排序', value: 'progress' },
                { label: '按名称排序', value: 'name' }
              ]}
            />
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="pj-empty">
            <div className="pj-empty-art">
              <span className="pj-empty-card pj-empty-card-1" />
              <span className="pj-empty-card pj-empty-card-2" />
              <span className="pj-empty-card pj-empty-card-3" />
            </div>
            <div className="pj-empty-title">
              {projects.length === 0 ? '还没有教学实训项目' : '没有符合筛选条件的项目'}
            </div>
            <div className="pj-empty-desc">
              {projects.length === 0
                ? '新建一个项目，把阶段、成员和本地代码目录一起挂上来。'
                : '换一个关键词，或者把筛选切回「全部」再看看。'}
            </div>
            {projects.length === 0 && (
              <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenModal}>
                新建第一个项目
              </Button>
            )}
          </div>
        ) : (
          <Row gutter={[18, 18]} className="pj-grid">
            {visibleProjects.map((project) => {
              const meta = STATUS_META[project.status] || STATUS_META.running
              const shownMembers = project.members.slice(0, 3)
              const restCount = project.members.length - shownMembers.length
              return (
                <Col xs={24} sm={12} xl={8} key={project.id}>
                  <div className="pj-card" style={{ '--tone': meta.hex }}>
                    <div className="pj-card-top">
                      <Tag className="pj-stage-tag">{project.stage}</Tag>
                      <div className="pj-card-top-right">
                        <span
                          className="pj-status-dot"
                          style={{ background: meta.bg, color: meta.hex }}
                        >
                          <i style={{ background: meta.hex }} />
                          {meta.text}
                        </span>
                        <Dropdown menu={buildMenu(project)} trigger={['click']} placement="bottomRight">
                          <Button type="text" size="small" icon={<MoreOutlined />} />
                        </Dropdown>
                      </div>
                    </div>

                    <div className="pj-card-name" onDoubleClick={() => openDirectory(project.path)}>
                      {project.name}
                    </div>
                    <div className="pj-card-code">
                      {project.code}
                      {project.path ? (
                        <Tooltip title={project.path}>
                          <FolderOutlined
                            className="pj-card-path-icon"
                            onClick={() => openDirectory(project.path)}
                          />
                        </Tooltip>
                      ) : null}
                    </div>
                    <div className={`pj-card-desc${project.desc ? '' : ' is-empty'}`}>
                      {project.desc || '暂无项目简介'}
                    </div>

                    <div className="pj-progress-head">
                      <span>阶段进度</span>
                      <b style={{ color: meta.hex }}>{project.progress}%</b>
                    </div>
                    <Progress
                      percent={project.progress}
                      showInfo={false}
                      strokeColor={meta.hex}
                      trailColor="#eef1f6"
                      size="small"
                    />

                    <div className="pj-card-foot">
                      <Space size={5} className="pj-updated">
                        <ClockCircleOutlined />
                        <span>{project.updatedAt || '尚未更新'}</span>
                      </Space>
                      <div className="pj-members">
                        {shownMembers.map((member) => (
                          <Tooltip title={member} key={member}>
                            <Avatar size={24} className="pj-avatar">
                              {member.slice(0, 1)}
                            </Avatar>
                          </Tooltip>
                        ))}
                        {restCount > 0 && <span className="pj-avatar-more">+{restCount}</span>}
                      </div>
                    </div>
                  </div>
                </Col>
              )
            })}
          </Row>
        )}

        <Modal
          open={isModalOpen}
          onCancel={handleCloseModal}
          footer={null}
          width={660}
          centered
          closeIcon={<CloseOutlined />}
          title={
            <div className="pj-modal-head">
              <div className="pj-modal-title">新建项目</div>
              <div className="pj-modal-sub">
                填写基础信息并绑定本地代码目录，创建后可在任务管理里拆分阶段任务
              </div>
            </div>
          }
        >
          <Form form={form} layout="vertical" requiredMark="optional" className="pj-form">
            <div className="pj-form-section">
              <div className="pj-form-section-title">基础信息</div>
              <Row gutter={16}>
                <Col span={14}>
                  <Form.Item
                    name="name"
                    label="项目名称"
                    rules={[{ required: true, message: '请输入项目名称' }]}
                  >
                    <Input placeholder="例如：USY 教学实训管理平台" maxLength={30} showCount />
                  </Form.Item>
                </Col>
                <Col span={10}>
                  <Form.Item name="code" label="项目编号">
                    <Input placeholder="留空自动生成 PRJ-001" maxLength={20} />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item
                name="stage"
                label="当前阶段"
                initialValue="需求分析"
                rules={[{ required: true, message: '请选择当前阶段' }]}
              >
                <Select
                  options={STAGES.map((s) => ({ label: s, value: s }))}
                  placeholder="选择项目所处的阶段"
                />
              </Form.Item>
            </div>

            <div className="pj-form-section">
              <div className="pj-form-section-title">本地目录</div>
              <Space.Compact style={{ width: '100%' }}>
                <Form.Item name="path" noStyle>
                  <Input
                    readOnly
                    placeholder="点击右侧按钮，从本机选择项目文件夹"
                    prefix={<FolderOpenOutlined />}
                  />
                </Form.Item>
                <Button onClick={handlePickDirectory} loading={picking}>
                  选择目录
                </Button>
              </Space.Compact>
              <div className="pj-form-tip">
                会通过 Electron 原生对话框选取，选好后双击项目卡片即可在资源管理器打开。
              </div>
            </div>

            <div className="pj-form-section">
              <div className="pj-form-section-title">项目简介</div>
              <Form.Item name="desc" style={{ marginBottom: 0 }}>
                <Input.TextArea
                  rows={3}
                  maxLength={120}
                  showCount
                  placeholder="一句话说明这个项目要做什么，方便组内同学对齐"
                />
              </Form.Item>
            </div>

            <div className="pj-form-actions">
              <Button onClick={handleCloseModal}>取消</Button>
              <Button type="primary" loading={submitting} onClick={handleSubmit}>
                创建项目
              </Button>
            </div>
          </Form>
        </Modal>
      </div>
    </>
  )
}
