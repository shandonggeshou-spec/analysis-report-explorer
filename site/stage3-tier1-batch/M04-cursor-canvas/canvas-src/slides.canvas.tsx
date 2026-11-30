import {
  BarChart,
  Button,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  LineChart,
  PieChart,
  Pill,
  Row,
  Spacer,
  Stack,
  Stat,
  Swatch,
  Table,
  Text,
  UsageBar,
  useCanvasState,
  useHostTheme,
} from "cursor/canvas";

const SLIDE_TITLES = [
  "01 年度总览",
  "02 经营节奏",
  "03 盈利剪刀差",
  "04 区域格局",
  "05 组织人效",
  "06 行业与客户",
  "07 风险诊断",
  "08 2026行动",
];

const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const MONTHLY_REV = [5026.8, 4891.9, 7339.9, 7598.9, 9594.3, 8038.3, 10044.9, 5781.1, 8237.2, 9125.5, 9770.0, 11441.6];
const MONTHLY_GP = [1954.0, 1842.6, 2931.5, 2901.0, 3696.2, 3231.5, 3590.0, 2215.5, 3049.9, 3514.8, 3636.2, 4388.9];

export default function AnnualReviewSlidesCanvas() {
  const theme = useHostTheme();
  const [slideIdx, setSlideIdx] = useCanvasState<number>("slideIndex", 0);

  const safeIdx = Math.max(0, Math.min(SLIDE_TITLES.length - 1, slideIdx));
  const prev = () => setSlideIdx((i) => Math.max(0, i - 1));
  const next = () => setSlideIdx((i) => Math.min(SLIDE_TITLES.length - 1, i + 1));

  return (
    <Stack gap={14} style={{ maxWidth: 1120, margin: "0 auto", padding: "6px 4px 24px" }}>
      <Row gap={8} align="center" wrap>
        <Text size="small" weight="semibold" tone="secondary">
          2025年度经营复盘汇报 · 第 {safeIdx + 1} / {SLIDE_TITLES.length} 页
        </Text>
        <Spacer />
        <Row gap={6}>
          <Button variant="secondary" disabled={safeIdx === 0} onClick={prev}>上一页</Button>
          <Button variant="primary" disabled={safeIdx === SLIDE_TITLES.length - 1} onClick={next}>下一页</Button>
        </Row>
      </Row>

      <UsageBar
        total={SLIDE_TITLES.length}
        segments={[{ id: "progress", value: safeIdx + 1, color: "blue" }]}
      />

      <Row gap={6} wrap>
        {SLIDE_TITLES.map((label, idx) => (
          <Pill key={label} size="sm" active={idx === safeIdx} onClick={() => setSlideIdx(idx)}>
            {label}
          </Pill>
        ))}
      </Row>

      <div
        style={{
          minHeight: 500,
          padding: "24px 28px",
          background: theme.bg.elevated,
          border: `1px solid ${theme.stroke.secondary}`,
          borderRadius: theme.radius.lg,
        }}
      >
        {safeIdx === 0 && (
          <Stack gap={20}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P01 · 核心总览</Pill>
              <Text size="small" tone="tertiary">数据来源：sales-order-details.csv · 2025年1–12月 · N=1,500笔</Text>
            </Row>
            <Stack gap={6}>
              <H1>2025年度经营复盘：9.69亿规模下的结构分化与提质跃迁</H1>
              <Text tone="secondary">
                全年完成销售额 96,890.4 万元、毛利 36,952.1 万元、加权毛利率 38.14%，服务 220 家制造与科技行业客户。
              </Text>
            </Stack>
            <Grid
              columns={4}
              gap={16}
              style={{
                padding: "16px 18px",
                background: theme.fill.quaternary,
                border: `1px solid ${theme.stroke.tertiary}`,
                borderRadius: theme.radius.md,
              }}
            >
              <Stat value="96,890.4 万" label="全年总销售额" />
              <Stat value="36,952.1 万" label="全年总毛利" tone="success" />
              <Stat value="38.14%" label="综合毛利率" tone="success" />
              <Stat value="64.6 万" label="平均客单价（1,500笔）" tone="info" />
            </Grid>
            <Callout tone="info" title="本次汇报聚焦三大核心命题">
              <Stack gap={6}>
                <Text size="small">1. 增长节奏：为何 Q4 贡献 31.3% 营收，而 7 月破亿却出现毛利率最低点？</Text>
                <Text size="small">2. 盈利结构：高毛利三板块如何以 30% 营收撑起 43.3% 总毛利？</Text>
                <Text size="small">3. 组织与区域：如何化解华东 61.9% 与 KA 团队 39.0% 的高集中度风险？</Text>
              </Stack>
            </Callout>
          </Stack>
        )}

        {safeIdx === 1 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P02 · 核心发现一：经营节奏</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">季度贡献：Q1 17.8% · Q2 26.0% · Q3 24.8% · Q4 31.3%</Text>
            </Row>
            <H1>全年呈“前低后高”冲刺格局，Q4单季营收 30,337 万元占 31.3%</H1>
            <Grid columns="1.6fr 1fr" gap={16}>
              <Card>
                <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元 · 月均 8,074万</Text>}>
                  1–12月营收与毛利走势
                </CardHeader>
                <CardBody>
                  <LineChart
                    categories={MONTHS}
                    series={[
                      { name: "月度销售额(万元)", data: MONTHLY_REV, tone: "info" },
                      { name: "月度毛利(万元)", data: MONTHLY_GP, tone: "success" },
                    ]}
                    height={250}
                    fill
                    valueSuffix="万"
                    referenceLines={[{ value: 8074.2, label: "月均 8,074万", tone: "neutral" }]}
                  />
                </CardBody>
              </Card>
              <Stack gap={12}>
                <Card>
                  <CardHeader>季度销售额对比（万元）</CardHeader>
                  <CardBody>
                    <BarChart
                      categories={["Q1", "Q2", "Q3", "Q4"]}
                      series={[{ name: "季度营收(万元)", data: [17258.6, 25231.5, 24063.2, 30337.1], tone: "info" }]}
                      height={145}
                      valueSuffix="万"
                      showValues
                    />
                  </CardBody>
                </Card>
                <Callout tone="warning" title="关键异常拐点">
                  <Text size="small">
                    7月自动化产线单月签单 2,050 万冲破亿元，但毛利率跌至全年最低 35.74%；8月环比骤降 42.4% 至 5,781 万；12月回升至 11,442 万峰值。
                  </Text>
                </Callout>
              </Stack>
            </Grid>
          </Stack>
        )}

        {safeIdx === 2 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P03 · 核心发现二：业务结构</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">硬件毛利率 30.88% vs 高毛利板块 55.07%</Text>
            </Row>
            <H1>盈利剪刀差：30.0% 高毛利业务贡献了 43.3% 的总毛利</H1>
            <UsageBar
              total={96890.4}
              topLeftLabel="营收结构：装备硬件占 70.0%（67,811万） vs 高毛利三板块占 30.0%（29,080万）"
              segments={[
                { id: "hw", value: 67810.7, color: "blue" },
                { id: "hi", value: 29079.7, color: "green" },
              ]}
            />
            <Grid columns="1.45fr 1fr" gap={16}>
              <Card>
                <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元</Text>}>
                  六大业务板块营收与毛利对比
                </CardHeader>
                <CardBody>
                  <BarChart
                    categories={["工业机器人", "数控机床", "自动化产线", "智能传感器", "工业软件", "售后服务"]}
                    series={[
                      { name: "销售额(万元)", data: [28202.9, 26258.6, 13349.2, 11519.4, 8901.4, 8658.9], tone: "info" },
                      { name: "毛利(万元)", data: [9623.1, 7755.3, 3558.5, 5393.3, 5858.4, 4763.5], tone: "success" },
                    ]}
                    height={230}
                    valueSuffix="万"
                  />
                </CardBody>
              </Card>
              <Stack gap={10}>
                <Table
                  headers={["业务板块", "毛利率", "客单价"]}
                  columnAlign={["left", "right", "right"]}
                  rowTone={["success", "success", "info", "neutral", "warning", "danger"]}
                  rows={[
                    ["工业软件", "65.81%", "41.2万"],
                    ["售后服务", "55.01%", "20.1万"],
                    ["智能传感器", "46.82%", "24.8万"],
                    ["工业机器人", "34.12%", "130.6万"],
                    ["数控机床", "29.53%", "179.9万"],
                    ["自动化产线", "26.66%", "476.8万"],
                  ]}
                />
                <Text size="small" tone="secondary">
                  工业软件以 9.2% 营收贡献 15.9% 总毛利；自动化产线客单价最高（476.8万）但毛利率不足 27%。
                </Text>
              </Stack>
            </Grid>
          </Stack>
        )}

        {safeIdx === 3 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P04 · 核心发现三：区域格局</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">华东占比 61.9% · 西南毛利率 42.82% 全国第一</Text>
            </Row>
            <H1>华东一超独大贡献 61.9% 营收，西南与华北展现高毛利潜力</H1>
            <Grid columns="1.2fr 1fr" gap={16}>
              <Card>
                <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元</Text>}>
                  五大区域销售额与毛利对比
                </CardHeader>
                <CardBody>
                  <BarChart
                    categories={["华东", "华南", "华北", "华中", "西南"]}
                    series={[
                      { name: "销售额(万元)", data: [59972.4, 14205.6, 10356.0, 8090.6, 4265.8], tone: "info" },
                      { name: "毛利(万元)", data: [22547.3, 5344.5, 4204.0, 3029.8, 1826.5], tone: "success" },
                    ]}
                    height={250}
                    valueSuffix="万"
                  />
                </CardBody>
              </Card>
              <Stack gap={12}>
                <Table
                  headers={["区域", "营收占比", "毛利率", "客户数"]}
                  columnAlign={["left", "right", "right", "right"]}
                  rowTone={["info", "neutral", "success", "neutral", "success"]}
                  rows={[
                    ["华东", "61.9%", "37.60%", "169家"],
                    ["华南", "14.7%", "37.62%", "62家"],
                    ["华北", "10.7%", "40.59%", "66家"],
                    ["华中", "8.4%", "37.45%", "50家"],
                    ["西南", "4.4%", "42.82%", "32家"],
                  ]}
                />
                <Callout tone="success" title="区域拓展机会">
                  <Text size="small">
                    西南（42.82%）与华北（40.59%）毛利率显著高于集团均值（38.14%），软件与传感器渗透率更高，是 2026 年高质量扩张的优先阵地。
                  </Text>
                </Callout>
              </Stack>
            </Grid>
          </Stack>
        )}

        {safeIdx === 4 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P05 · 核心发现四：组织人效</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">全员 45 名销售 · 人均产值 2,153 万元</Text>
            </Row>
            <H1>大客户KA团队以 7 人创造 39.0% 营收，人均产值高达 5,394 万元</H1>
            <Grid columns="1.25fr 1fr" gap={16}>
              <Card>
                <CardHeader trailing={<Text size="small" tone="tertiary">销售额（万元）</Text>}>
                  七大销售团队营收与规模对比
                </CardHeader>
                <CardBody>
                  <BarChart
                    horizontal
                    categories={["大客户KA(7人)", "华南大区(8人)", "华东一队(8人)", "华东二队(7人)", "华北大区(6人)", "华中大区(5人)", "西南大区(4人)"]}
                    series={[{ name: "销售额(万元)", data: [37755.2, 14205.6, 11436.5, 10780.7, 10356.0, 8090.6, 4265.8], tone: "info" }]}
                    height={250}
                    valueSuffix="万"
                    showValues
                  />
                </CardBody>
              </Card>
              <Stack gap={10}>
                <Table
                  headers={["Top销售", "所属团队", "营收(万)", "毛利率"]}
                  columnAlign={["left", "left", "right", "right"]}
                  rowTone={["success", "info", "info", "success", "neutral", "neutral"]}
                  rows={[
                    ["杜艳", "大客户KA", "7,958.6", "37.7%"],
                    ["朱凯", "大客户KA", "7,139.2", "34.1%"],
                    ["孙刚", "大客户KA", "6,555.3", "37.2%"],
                    ["王静", "华北大区", "4,726.3", "38.1%"],
                    ["曹璐", "大客户KA", "4,535.4", "38.6%"],
                    ["孙超", "大客户KA", "4,257.4", "41.2%"],
                  ]}
                />
                <Text size="small" tone="secondary">
                  KA 团队人均产值 5,393.6 万，是其余六支团队均值（1,574 万）的 3.4 倍；Top 6 销售中有 5 人来自 KA 团队，急需向大区复制大客户方法论。
                </Text>
              </Stack>
            </Grid>
          </Stack>
        )}

        {safeIdx === 5 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P06 · 核心发现五：行业与客户</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">220家活跃客户 · Top10客户占16.6%集中度健康</Text>
            </Row>
            <H1>汽车+新能源撑起 48.0% 营收，B 级客户为基本盘、新客贡献 33.4%</H1>
            <Grid columns="1.35fr 1fr" gap={16}>
              <Card>
                <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元</Text>}>
                  七大行业销售额排行
                </CardHeader>
                <CardBody>
                  <BarChart
                    horizontal
                    categories={["汽车及零部件", "新能源", "3C电子", "通用机械", "家电", "食品饮料", "医疗器械"]}
                    series={[{ name: "销售额(万元)", data: [25430.3, 21095.9, 18048.2, 17289.6, 6207.0, 5828.2, 2991.2], tone: "info" }]}
                    height={250}
                    valueSuffix="万"
                    showValues
                  />
                </CardBody>
              </Card>
              <Stack gap={12}>
                <Card>
                  <CardHeader>客户等级营收分布（A/B/C）</CardHeader>
                  <CardBody>
                    <PieChart
                      donut
                      size={168}
                      data={[
                        { label: "B级 (105家 · 52.1%)", value: 50473.6, tone: "info" },
                        { label: "A级 (42家 · 28.5%)", value: 27584.8, tone: "success" },
                        { label: "C级 (73家 · 19.4%)", value: 18832.0, tone: "neutral" },
                      ]}
                    />
                  </CardBody>
                </Card>
                <Text size="small" tone="secondary">
                  老客户贡献 64,488.6 万（66.6%，毛利率 38.38%），新客户贡献 32,401.8 万（33.4%，毛利率 37.65%），获客动能充足。
                </Text>
              </Stack>
            </Grid>
          </Stack>
        )}

        {safeIdx === 6 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P07 · 核心发现六：风险诊断</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">平均折扣率 6.03% · 非全款占比 59.1%</Text>
            </Row>
            <H1>四大经营隐忧：高集中度、低毛利大单、淡季波动与账期结构</H1>
            <Grid columns={2} gap={16}>
              <Stack gap={12}>
                <UsageBar
                  total={96890.4}
                  topLeftLabel="付款方式：全款 40.9% · 分期 38.4% · 账期 20.7%"
                  topRightLabel="非全款 57,282万"
                  segments={[
                    { id: "full", value: 39608.3, color: "green" },
                    { id: "inst", value: 37197.1, color: "orange" },
                    { id: "credit", value: 20085.0, color: "purple" },
                  ]}
                />
                <Table
                  headers={["折扣区间", "订单数", "销售额(万)", "加权毛利率"]}
                  columnAlign={["left", "right", "right", "right"]}
                  rows={[
                    ["0% – 4%", "513", "33,041.1", "38.34%"],
                    ["4% – 8%", "473", "30,560.1", "37.91%"],
                    ["8% – 12%", "511", "33,006.2", "38.13%"],
                    ["12% 以上", "3", "283.0", "39.79%"],
                  ]}
                />
              </Stack>
              <Stack gap={10}>
                <Callout tone="danger" title="1. 区域与团队单点依赖">
                  <Text size="small">华东占 61.9%、KA 团队 7 人占 39.0%，组织抗风险缓冲不足。</Text>
                </Callout>
                <Callout tone="warning" title="2. 重资产硬件拉低毛利底盘">
                  <Text size="small">自动化产线（26.66%）与数控机床（29.53%）占 40.9% 营收，压制整体盈利弹性。</Text>
                </Callout>
                <Callout tone="info" title="3. 淡旺季波幅与现金流占用">
                  <Text size="small">2月（4,892万）不足12月一半；分期与账期合计占 59.1%，需关注回款周期。</Text>
                </Callout>
              </Stack>
            </Grid>
          </Stack>
        )}

        {safeIdx === 7 && (
          <Stack gap={16}>
            <Row gap={8} align="center">
              <Pill size="sm" active>P08 · 2026 行动路线图</Pill>
              <Spacer />
              <Text size="small" tone="tertiary">目标：破11亿营收 · 综合毛利率迈向 40%</Text>
            </Row>
            <H1>2026年四大增长与提质杠杆：调结构、扩区域、提人效、稳节奏</H1>
            <Grid columns={2} gap={14}>
              <Card>
                <CardHeader trailing={<Pill size="sm">毛利率 +1.5pp</Pill>}>
                  01 · 产品组合升级（软硬捆绑）
                </CardHeader>
                <CardBody>
                  <Row gap={10} align="start">
                    <Swatch color="green" />
                    <Text size="small" tone="secondary">
                      机器人/数控机床/自动化产线订单强制配套工业软件模块与年度维保包，推动高毛利三板块营收占比由 30.0% 提升至 36%+。
                    </Text>
                  </Row>
                </CardBody>
              </Card>
              <Card>
                <CardHeader trailing={<Pill size="sm">非华东 ≥ 45%</Pill>}>
                  02 · 区域梯队扩张（复制KA打法）
                </CardHeader>
                <CardBody>
                  <Row gap={10} align="start">
                    <Swatch color="blue" />
                    <Text size="small" tone="secondary">
                      在华南、华北增设区域 KA 专班，加码高毛利西南市场（42.82%）与医疗器械行业（40.33%），降低华东单一区域依赖。
                    </Text>
                  </Row>
                </CardBody>
              </Card>
              <Card>
                <CardHeader trailing={<Pill size="sm">105家B级升A</Pill>}>
                  03 · 客户分层运营与折扣红线
                </CardHeader>
                <CardBody>
                  <Row gap={10} align="start">
                    <Swatch color="purple" />
                    <Text size="small" tone="secondary">
                      筛选年采超 800 万的 B 级制造客户升维 A 级专属服务；针对低毛利硬件收紧 8% 以上折扣审批权限，守住项目盈利底线。
                    </Text>
                  </Row>
                </CardBody>
              </Card>
              <Card>
                <CardHeader trailing={<Pill size="sm">全款占比 ≥ 48%</Pill>}>
                  04 · 淡季前置签单与现金流优化
                </CardHeader>
                <CardBody>
                  <Row gap={10} align="start">
                    <Swatch color="orange" />
                    <Text size="small" tone="secondary">
                      12月末与7月初前置锁定年度维保续约与传感器备件集采，平滑 1–2 月及 8 月波谷；以小额全款激励压降长账期占比。
                    </Text>
                  </Row>
                </CardBody>
              </Card>
            </Grid>
            <Divider />
            <Row align="center">
              <Text size="small" tone="tertiary">汇报完毕 · 可点击顶部页签回顾任意核心发现</Text>
              <Spacer />
              <Button variant="secondary" onClick={() => setSlideIdx(0)}>返回首页</Button>
            </Row>
          </Stack>
        )}
      </div>
    </Stack>
  );
}
