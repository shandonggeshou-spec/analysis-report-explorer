import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  CollapsibleSection,
  Divider,
  Grid,
  H1,
  H2,
  H3,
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
  useHostTheme,
} from "cursor/canvas";

const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const MONTHLY_REV = [5026.8, 4891.9, 7339.9, 7598.9, 9594.3, 8038.3, 10044.9, 5781.1, 8237.2, 9125.5, 9770.0, 11441.6];
const MONTHLY_GP = [1954.0, 1842.6, 2931.5, 2901.0, 3696.2, 3231.5, 3590.0, 2215.5, 3049.9, 3514.8, 3636.2, 4388.9];
const MONTHLY_GM = [38.87, 37.67, 39.94, 38.18, 38.52, 40.20, 35.74, 38.32, 37.03, 38.52, 37.22, 38.36];

const SEGMENTS = [
  { name: "工业机器人", rev: 28202.9, revShare: 29.1, gp: 9623.1, gpShare: 26.0, gm: 34.12, cnt: 216, aov: 130.6, tone: "neutral" as const },
  { name: "数控机床", rev: 26258.6, revShare: 27.1, gp: 7755.3, gpShare: 21.0, gm: 29.53, cnt: 146, aov: 179.9, tone: "warning" as const },
  { name: "自动化产线", rev: 13349.2, revShare: 13.8, gp: 3558.5, gpShare: 9.6, gm: 26.66, cnt: 28, aov: 476.8, tone: "danger" as const },
  { name: "智能传感器", rev: 11519.4, revShare: 11.9, gp: 5393.3, gpShare: 14.6, gm: 46.82, cnt: 464, aov: 24.8, tone: "info" as const },
  { name: "工业软件", rev: 8901.4, revShare: 9.2, gp: 5858.4, gpShare: 15.9, gm: 65.81, cnt: 216, aov: 41.2, tone: "success" as const },
  { name: "售后服务", rev: 8658.9, revShare: 8.9, gp: 4763.5, gpShare: 12.9, gm: 55.01, cnt: 430, aov: 20.1, tone: "success" as const },
];

const TEAMS = [
  { name: "大客户KA团队", headcount: 7, rev: 37755.2, gp: 14310.3, gm: 37.90, perCapita: 5393.6 },
  { name: "华南大区", headcount: 8, rev: 14205.6, gp: 5344.5, gm: 37.62, perCapita: 1775.7 },
  { name: "华东一队", headcount: 8, rev: 11436.5, gp: 4263.3, gm: 37.28, perCapita: 1429.6 },
  { name: "华东二队", headcount: 7, rev: 10780.7, gp: 3973.7, gm: 36.86, perCapita: 1540.1 },
  { name: "华北大区", headcount: 6, rev: 10356.0, gp: 4204.0, gm: 40.59, perCapita: 1726.0 },
  { name: "华中大区", headcount: 5, rev: 8090.6, gp: 3029.8, gm: 37.45, perCapita: 1618.1 },
  { name: "西南大区", headcount: 4, rev: 4265.8, gp: 1826.5, gm: 42.82, perCapita: 1066.5 },
];

const REGIONS = [
  { name: "华东", rev: 59972.4, share: 61.9, gp: 22547.3, gm: 37.60, cnt: 909, custs: 169, tone: "info" as const },
  { name: "华南", rev: 14205.6, share: 14.7, gp: 5344.5, gm: 37.62, cnt: 201, custs: 62, tone: "neutral" as const },
  { name: "华北", rev: 10356.0, share: 10.7, gp: 4204.0, gm: 40.59, cnt: 196, custs: 66, tone: "success" as const },
  { name: "华中", rev: 8090.6, share: 8.4, gp: 3029.8, gm: 37.45, cnt: 106, custs: 50, tone: "neutral" as const },
  { name: "西南", rev: 4265.8, share: 4.4, gp: 1826.5, gm: 42.82, cnt: 88, custs: 32, tone: "success" as const },
];

export default function AnnualSalesReportCanvas() {
  const theme = useHostTheme();

  return (
    <Stack gap={20} style={{ maxWidth: 1080, margin: "0 auto", padding: "8px 4px 32px" }}>
      <Stack gap={8}>
        <Row gap={8} align="center" wrap>
          <Pill size="sm" active>管理层年度复盘</Pill>
          <Pill size="sm">2025年1–12月</Pill>
          <Pill size="sm">1,500笔订单 · 220家客户 · 45名销售</Pill>
          <Spacer />
          <Text size="small" tone="tertiary">数据来源：sales-order-details.csv</Text>
        </Row>
        <H1>2025年度销售经营复盘图文报告</H1>
        <Text tone="secondary">
          围绕全年 96,890.4 万元营收与 36,952.1 万元毛利，从经营节奏、业务结构、区域人效与客户分层四个维度剖析增长引擎与盈利短板，提出 2026 年结构升级与提质增效行动方案。
        </Text>
      </Stack>

      <Grid columns={4} gap={16} style={{ padding: "12px 16px", background: theme.fill.quaternary, border: `1px solid ${theme.stroke.tertiary}`, borderRadius: theme.radius.lg }}>
        <Stat value="96,890.4 万" label="全年总营收（+Q4占比31.3%）" />
        <Stat value="36,952.1 万" label="全年总毛利（加权毛利率38.14%）" tone="success" />
        <Stat value="64.6 万" label="平均客单价（1,500笔 / 4,723套）" tone="info" />
        <Stat value="33.4%" label="新客户营收占比（32,401.8万）" />
      </Grid>

      <Callout tone="info" title="核心经营结论（Executive Summary）">
        <Stack gap={6}>
          <Text size="small">
            <Text weight="semibold">1. 规模逼近十亿，年末冲刺显著：</Text>
            全年实现营收 96,890.4 万元、综合毛利率 38.14%。季度呈“Q1筑底（17.8%）→ Q2爬坡（26.0%）→ Q3分化（24.8%）→ Q4冲刺（31.3%）”走势，12月单月营收达 11,441.6 万元创全年新高。
          </Text>
          <Text size="small">
            <Text weight="semibold">2. 业务盈利剪刀差突出：</Text>
            装备硬件三板块（工业机器人、数控机床、自动化产线）贡献 70.0% 营收但毛利率仅 30.88%；高毛利三板块（工业软件 65.81%、售后服务 55.01%、智能传感器 46.82%）以 30.0% 营收撑起 43.3% 总毛利。
          </Text>
          <Text size="small">
            <Text weight="semibold">3. 区域与大客户团队高度集中：</Text>
            华东大区占全年营收 61.9%（59,972.4 万元）；大客户KA团队仅 7 人即创造 37,755.2 万元（占比 39.0%），人均产值 5,393.6 万元，为其他六支团队均值（1,574 万元）的 3.4 倍。
          </Text>
        </Stack>
      </Callout>

      <Divider />

      <Stack gap={12}>
        <H2>一、全年经营节奏：Q4 冲刺拉动增长，7–8 月呈大单与淡季分化</H2>
        <Text tone="secondary">
          上半年受 Q1 春节淡季（1–2月均不足 5,100 万）影响起步偏缓，3月起跃升至 7,300 万以上平台。7月凭借自动化产线大单（单月 2,049.7 万）突破亿元大关，但也导致当月毛利率下探至全年最低点 35.74%；8月大单退潮回落至 5,781.1 万；Q4 三月连续突破 9,100 万并在 12 月冲高至 11,441.6 万。
        </Text>
        <Grid columns="1.6fr 1fr" gap={16}>
          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元 · 虚线为月均营收 8,074万</Text>}>
              2025年1–12月销售额与毛利走势
            </CardHeader>
            <CardBody>
              <LineChart
                categories={MONTHS}
                series={[
                  { name: "月度销售额(万元)", data: MONTHLY_REV, tone: "info" },
                  { name: "月度毛利(万元)", data: MONTHLY_GP, tone: "success" },
                ]}
                height={230}
                fill
                valueSuffix=" 万"
                referenceLines={[{ value: 8074.2, label: "月均 8,074万", tone: "neutral" }]}
              />
              <Text size="small" tone="tertiary" style={{ marginTop: 8 }}>
                数据来源：sales-order-details.csv · 2025年1–12月 · X轴：月份 / Y轴：金额（万元）
              </Text>
            </CardBody>
          </Card>

          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">加权毛利率（%）</Text>}>
              月度毛利率波动（6月峰值 vs 7月谷底）
            </CardHeader>
            <CardBody>
              <LineChart
                categories={MONTHS}
                series={[{ name: "综合毛利率(%)", data: MONTHLY_GM, tone: "warning" }]}
                height={230}
                valueSuffix="%"
                beginAtZero={false}
                yMin={34}
                yMax={42}
                referenceLines={[{ value: 38.14, label: "全年 38.14%", tone: "success" }]}
              />
              <Text size="small" tone="tertiary" style={{ marginTop: 8 }}>
                注：6月高毛利板块占比提升至 40.20%；7月自动化产线大单拉低毛利率至 35.74%
              </Text>
            </CardBody>
          </Card>
        </Grid>
      </Stack>

      <Divider />

      <Stack gap={12}>
        <H2>二、业务结构亮点：30% 高毛利板块贡献 43.3% 总毛利</H2>
        <Text tone="secondary">
          公司六大业务板块已形成清晰的“规模基石 + 利润引擎”双层结构。工业机器人（29.1%）与数控机床（27.1%）贡献超半数营收，自动化产线客单价高达 476.8 万元但毛利率仅 26.66%；反观工业软件（65.81%）、售后服务（55.01%）和智能传感器（46.82%）三者合计仅占 30.0% 营收，却贡献了 16,015.2 万元毛利（占总毛利 43.3%），是稳住集团盈利底盘的核心压舱石。
        </Text>

        <UsageBar
          total={36952.1}
          topLeftLabel="总毛利结构：高毛利三板块占 43.3%（16,015.2万） vs 装备硬件占 56.7%（20,936.9万）"
          topRightLabel="合计 36,952.1 万元"
          segments={[
            { id: "robot", value: 9623.1, color: "blue" },
            { id: "cnc", value: 7755.3, color: "cyan" },
            { id: "line", value: 3558.5, color: "gray" },
            { id: "soft", value: 5858.4, color: "green" },
            { id: "sensor", value: 5393.3, color: "purple" },
            { id: "service", value: 4763.5, color: "orange" },
          ]}
        />

        <Grid columns="1.5fr 1fr" gap={16}>
          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元</Text>}>
              六大业务板块营收与毛利对比
            </CardHeader>
            <CardBody>
              <BarChart
                categories={SEGMENTS.map((s) => s.name)}
                series={[
                  { name: "销售额(万元)", data: SEGMENTS.map((s) => s.rev), tone: "info" },
                  { name: "毛利(万元)", data: SEGMENTS.map((s) => s.gp), tone: "success" },
                ]}
                height={230}
                valueSuffix=" 万"
              />
              <Text size="small" tone="tertiary" style={{ marginTop: 8 }}>
                数据来源：sales-order-details.csv · 2025全年 · 工业软件以9.2%营收贡献15.9%毛利
              </Text>
            </CardBody>
          </Card>

          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">按毛利贡献占比</Text>}>
              硬件基石 vs 高毛利引擎
            </CardHeader>
            <CardBody>
              <PieChart
                donut
                size={195}
                data={[
                  { label: "装备硬件毛利 (30.9%)", value: 20936.9, tone: "info" },
                  { label: "高毛利业务毛利 (55.1%)", value: 16015.2, tone: "success" },
                ]}
              />
              <Text size="small" tone="tertiary" style={{ marginTop: 8 }}>
                装备硬件含机器人/数控机床/自动化产线；高毛利含软件/传感器/售后
              </Text>
            </CardBody>
          </Card>
        </Grid>

        <H3>六大业务板块核心经营指标明细</H3>
        <Table
          striped
          headers={["业务板块", "销售额(万元)", "营收占比", "毛利(万元)", "毛利占比", "加权毛利率", "订单数", "客单价(万元)"]}
          columnAlign={["left", "right", "right", "right", "right", "right", "right", "right"]}
          rowTone={SEGMENTS.map((s) => s.tone)}
          rows={SEGMENTS.map((s) => [
            s.name,
            s.rev.toLocaleString("zh-CN", { minimumFractionDigits: 1 }),
            `${s.revShare.toFixed(1)}%`,
            s.gp.toLocaleString("zh-CN", { minimumFractionDigits: 1 }),
            `${s.gpShare.toFixed(1)}%`,
            `${s.gm.toFixed(2)}%`,
            String(s.cnt),
            s.aov.toFixed(1),
          ])}
        />
      </Stack>

      <Divider />

      <Stack gap={12}>
        <H2>三、区域格局、组织人效与客户行业分布</H2>
        <Text tone="secondary">
          区域上，华东大区（含大客户KA、华东一队、华东二队）贡献 59,972.4 万元（61.9%），华南（14.7%）与华北（10.7%）居二三梯队，西南虽仅占 4.4% 但毛利率高达 42.82% 位列全国第一。行业上，汽车及零部件（26.2%）与新能源（21.8%）合计占 48.0%，叠加 3C 电子（18.6%）与通用机械（17.8%）构成 84.4% 营收核心。客户等级中，B 级客户贡献 52.1% 营收，A 级 42 家头部客户以 28.5% 营收呈现最高单客产值（656.8 万/家）。
        </Text>

        <Grid columns="1.15fr 1fr" gap={16}>
          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元 · KA人均5,394万</Text>}>
              七大销售团队年度营收排行
            </CardHeader>
            <CardBody>
              <BarChart
                horizontal
                categories={TEAMS.map((t) => `${t.name}(${t.headcount}人)`)}
                series={[{ name: "销售额(万元)", data: TEAMS.map((t) => t.rev), tone: "info" }]}
                height={240}
                valueSuffix=" 万"
                showValues
              />
              <Text size="small" tone="tertiary" style={{ marginTop: 8 }}>
                数据来源：sales-order-details.csv · 2025全年 · KA团队7人贡献39.0%总营收
              </Text>
            </CardBody>
          </Card>

          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">单位：万元</Text>}>
              七大客户行业营收分布
            </CardHeader>
            <CardBody>
              <BarChart
                horizontal
                categories={["汽车及零部件", "新能源", "3C电子", "通用机械", "家电", "食品饮料", "医疗器械"]}
                series={[{ name: "销售额(万元)", data: [25430.3, 21095.9, 18048.2, 17289.6, 6207.0, 5828.2, 2991.2], tone: "success" }]}
                height={240}
                valueSuffix=" 万"
                showValues
              />
              <Text size="small" tone="tertiary" style={{ marginTop: 8 }}>
                汽车+新能源合计46,526.2万（48.0%）；医疗器械毛利率最高达40.33%
              </Text>
            </CardBody>
          </Card>
        </Grid>

        <H3>五大区域经营表现与盈利质量</H3>
        <Table
          striped
          headers={["所属区域", "销售额(万元)", "营收占比", "毛利(万元)", "加权毛利率", "订单数", "覆盖客户数"]}
          columnAlign={["left", "right", "right", "right", "right", "right", "right"]}
          rowTone={REGIONS.map((r) => r.tone)}
          rows={REGIONS.map((r) => [
            r.name,
            r.rev.toLocaleString("zh-CN", { minimumFractionDigits: 1 }),
            `${r.share.toFixed(1)}%`,
            r.gp.toLocaleString("zh-CN", { minimumFractionDigits: 1 }),
            `${r.gm.toFixed(2)}%`,
            String(r.cnt),
            String(r.custs),
          ])}
        />
      </Stack>

      <Divider />

      <Stack gap={12}>
        <H2>四、短板诊断与 2026 年改进建议</H2>
        <Callout tone="warning" title="三大核心经营风险警示">
          <Stack gap={4}>
            <Text size="small">
              1. 区域与团队单点依赖：华东占比 61.9%、KA 团队 7 人占比 39.0%，一旦头部大客户资本开支放缓或核心销售流动，整体营收波动风险大。
            </Text>
            <Text size="small">
              2. 低毛利硬件拖累盈利：自动化产线（26.66%）与数控机床（29.53%）合计占 40.9% 营收，且 7 月大单直接将全公司毛利率拉低至 35.74%。
            </Text>
            <Text size="small">
              3. 现金流与淡季波动：分期（38.4%）+ 账期（20.7%）合计占 59.1% 营收；1–2 月与 8 月营收不足峰值一半，交付与产能利用率不均。
            </Text>
          </Stack>
        </Callout>

        <Stack gap={4}>
          <CollapsibleSection
            title="建议一：推行“硬件+软件/维保”捆绑方案，力争高毛利营收占比由 30% 提至 36%"
            leading={<Swatch color="green" />}
            trailing={<Text size="small" tone="tertiary">目标毛利率 +1.5pp</Text>}
            defaultOpen
          >
            <Text size="small" tone="secondary">
              针对工业机器人、数控机床、自动化产线三类重资产订单，强制配套 1–3 年售后服务包与工业软件授权模块；设立软件与传感器独立专项提成系数，降低单一自动化产线低毛利项目对季度利润的冲击。
            </Text>
          </CollapsibleSection>

          <CollapsibleSection
            title="建议二：将 KA 大客户打法向华南、华北与西南高毛利区复制，降低华东单一依赖"
            leading={<Swatch color="blue" />}
            trailing={<Text size="small" tone="tertiary">非华东占比目标 ≥ 45%</Text>}
            defaultOpen
          >
            <Text size="small" tone="secondary">
              华北（40.59%）与西南（42.82%）已验证高毛利需求韧性，2026 年在华南、华北各设立区域 KA 专班，重点深耕新能源汽车、医疗器械与 3C 电子龙头客户，将非华东区域营收占比从 38.1% 提升至 45% 以上。
            </Text>
          </CollapsibleSection>

          <CollapsibleSection
            title="建议三：实施 B 级客户升 A 计划与阶梯折扣审批，守住毛利红线"
            leading={<Swatch color="purple" />}
            trailing={<Text size="small" tone="tertiary">覆盖 105 家 B 级客户</Text>}
          >
            <Text size="small" tone="secondary">
              B 级客户贡献 52.1% 营收但毛利率最低（37.43%），且折扣 8–12% 区间订单达 511 笔（占 34%）。建议建立按板块差异化的折扣红线：自动化产线/数控机床折扣超 8% 需大区总审批，同时筛选年采超 800 万的 B 级潜力客户纳入 A 级专属服务体系。
            </Text>
          </CollapsibleSection>

          <CollapsibleSection
            title="建议四：建立 Q1 与 8 月前置签单激励，优化全款与分期回款结构"
            leading={<Swatch color="orange" />}
            trailing={<Text size="small" tone="tertiary">平滑淡旺季波幅</Text>}
          >
            <Text size="small" tone="secondary">
              针对 1–2 月及 8 月淡季低谷，提前在 12 月末与 7 月初锁定售后年度框架续约与传感器备件集采订单；对全款客户给予 1–2% 现金折扣替代隐性降价，将全款占比从 40.9% 提升至 48% 以上，改善经营性现金流。
            </Text>
          </CollapsibleSection>
        </Stack>
      </Stack>
    </Stack>
  );
}
