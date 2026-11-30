import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Grid,
  H1,
  LineChart,
  PieChart,
  Pill,
  Row,
  Spacer,
  Stack,
  Stat,
  Table,
  Text,
  UsageBar,
  useCanvasState,
  useHostTheme,
} from "cursor/canvas";

const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const MONTHLY_REV = [5026.8, 4891.9, 7339.9, 7598.9, 9594.3, 8038.3, 10044.9, 5781.1, 8237.2, 9125.5, 9770.0, 11441.6];
const MONTHLY_GP = [1954.0, 1842.6, 2931.5, 2901.0, 3696.2, 3231.5, 3590.0, 2215.5, 3049.9, 3514.8, 3636.2, 4388.9];

const TEAMS = [
  { name: "大客户KA", rev: 37755.2, gp: 14310.3, gm: 37.90 },
  { name: "华南大区", rev: 14205.6, gp: 5344.5, gm: 37.62 },
  { name: "华东一队", rev: 11436.5, gp: 4263.3, gm: 37.28 },
  { name: "华东二队", rev: 10780.7, gp: 3973.7, gm: 36.86 },
  { name: "华北大区", rev: 10356.0, gp: 4204.0, gm: 40.59 },
  { name: "华中大区", rev: 8090.6, gp: 3029.8, gm: 37.45 },
  { name: "西南大区", rev: 4265.8, gp: 1826.5, gm: 42.82 },
];

const SEGMENTS = [
  { name: "工业机器人", rev: 28202.9, gp: 9623.1, share: 29.1, gm: 34.12, tone: "info" as const },
  { name: "数控机床", rev: 26258.6, gp: 7755.3, share: 27.1, gm: 29.53, tone: "warning" as const },
  { name: "自动化产线", rev: 13349.2, gp: 3558.5, share: 13.8, gm: 26.66, tone: "danger" as const },
  { name: "智能传感器", rev: 11519.4, gp: 5393.3, share: 11.9, gm: 46.82, tone: "info" as const },
  { name: "工业软件", rev: 8901.4, gp: 5858.4, share: 9.2, gm: 65.81, tone: "success" as const },
  { name: "售后服务", rev: 8658.9, gp: 4763.5, share: 8.9, gm: 55.01, tone: "success" as const },
];

const INDUSTRIES = [
  { name: "汽车及零部件", rev: 25430.3, gp: 9887.9 },
  { name: "新能源", rev: 21095.9, gp: 7850.7 },
  { name: "3C电子", rev: 18048.2, gp: 6969.5 },
  { name: "通用机械", rev: 17289.6, gp: 6365.5 },
  { name: "家电", rev: 6207.0, gp: 2399.0 },
  { name: "食品饮料", rev: 5828.2, gp: 2273.2 },
  { name: "医疗器械", rev: 2991.2, gp: 1206.3 },
];

const TOP_REPS = [
  { name: "杜艳", team: "大客户KA", rev: 7958.6, gp: 3000.9, gm: "37.7%", cnt: 121 },
  { name: "朱凯", team: "大客户KA", rev: 7139.2, gp: 2437.0, gm: "34.1%", cnt: 81 },
  { name: "孙刚", team: "大客户KA", rev: 6555.3, gp: 2439.6, gm: "37.2%", cnt: 85 },
  { name: "王静", team: "华北大区", rev: 4726.3, gp: 1801.8, gm: "38.1%", cnt: 67 },
  { name: "曹璐", team: "大客户KA", rev: 4535.4, gp: 1752.1, gm: "38.6%", cnt: 74 },
];

export default function ExecutiveCockpitCanvas() {
  const theme = useHostTheme();
  const [mode, setMode] = useCanvasState<"rev" | "gp">("cockpitMode", "rev");

  const isRev = mode === "rev";
  const unitLabel = isRev ? "销售额(万元)" : "毛利(万元)";

  return (
    <Stack gap={12} style={{ maxWidth: 1320, margin: "0 auto", padding: "4px 4px 16px" }}>
      <Row gap={12} align="center" wrap>
        <Stack gap={2}>
          <H1>2025销售业绩管理驾驶舱大屏</H1>
          <Text size="small" tone="tertiary">
            全域经营一屏总览 · 数据来源：sales-order-details.csv · 统计周期：2025年1–12月（1,500笔订单）
          </Text>
        </Stack>
        <Spacer />
        <Row gap={6} align="center">
          <Pill size="sm" active={isRev} onClick={() => setMode("rev")}>营收视角</Pill>
          <Pill size="sm" active={!isRev} onClick={() => setMode("gp")}>毛利视角</Pill>
          <Pill size="sm">综合毛利率 38.14%</Pill>
        </Row>
      </Row>

      <Grid
        columns={5}
        gap={12}
        style={{
          padding: "10px 14px",
          background: theme.fill.quaternary,
          border: `1px solid ${theme.stroke.tertiary}`,
          borderRadius: theme.radius.lg,
        }}
      >
        <Stat value="96,890.4 万" label="全年总营收（12月峰值 11,442万）" />
        <Stat value="36,952.1 万" label="全年总毛利（月均 3,079万）" tone="success" />
        <Stat value="38.14%" label="综合毛利率（西南最高 42.82%）" tone="success" />
        <Stat value="1,500 笔" label="总订单量（客单价 64.6万）" tone="info" />
        <Stat value="220 家" label="活跃客户（新客营收占 33.4%）" />
      </Grid>

      <Grid columns="1.08fr 1.48fr 1.14fr" gap={12} align="stretch">
        <Card>
          <CardHeader trailing={<Text size="small" tone="tertiary">{unitLabel}</Text>}>
            区域团队业绩排行
          </CardHeader>
          <CardBody style={{ padding: 12 }}>
            <Stack gap={12}>
              <BarChart
                horizontal
                categories={TEAMS.map((t) => t.name)}
                series={[
                  {
                    name: unitLabel,
                    data: TEAMS.map((t) => (isRev ? t.rev : t.gp)),
                    tone: isRev ? "info" : "success",
                  },
                ]}
                height={208}
                valueSuffix="万"
                showValues
              />
              <UsageBar
                total={96890.4}
                topLeftLabel="五大区域营收结构（华东 61.9%）"
                topRightLabel="华南14.7% · 华北10.7%"
                segments={[
                  { id: "east", value: 59972.4, color: "blue" },
                  { id: "south", value: 14205.6, color: "green" },
                  { id: "north", value: 10356.0, color: "purple" },
                  { id: "central", value: 8090.6, color: "orange" },
                  { id: "sw", value: 4265.8, color: "cyan" },
                ]}
              />
            </Stack>
          </CardBody>
        </Card>

        <Card>
          <CardHeader trailing={<Text size="small" tone="tertiary">月度营收 & 毛利 · 万元</Text>}>
            2025月度走势与季度冲刺节奏
          </CardHeader>
          <CardBody style={{ padding: 12 }}>
            <Stack gap={10}>
              <LineChart
                categories={MONTHS}
                series={[
                  { name: "月度销售额(万元)", data: MONTHLY_REV, tone: "info" },
                  { name: "月度毛利(万元)", data: MONTHLY_GP, tone: "success" },
                ]}
                height={196}
                fill
                valueSuffix="万"
                referenceLines={[
                  {
                    value: isRev ? 8074.2 : 3079.3,
                    label: isRev ? "月均营收 8,074万" : "月均毛利 3,079万",
                    tone: "neutral",
                  },
                ]}
              />
              <Grid
                columns={4}
                gap={8}
                style={{
                  padding: "8px 10px",
                  background: theme.fill.quaternary,
                  borderRadius: theme.radius.md,
                  border: `1px solid ${theme.stroke.tertiary}`,
                }}
              >
                <Stat value="17,259万" label="Q1 占17.8% · 毛利39.0%" />
                <Stat value="25,232万" label="Q2 占26.0% · 毛利39.0%" />
                <Stat value="24,063万" label="Q3 占24.8% · 毛利36.8%" tone="warning" />
                <Stat value="30,337万" label="Q4 占31.3% · 毛利38.0%" tone="success" />
              </Grid>
            </Stack>
          </CardBody>
        </Card>

        <Card>
          <CardHeader trailing={<Text size="small" tone="tertiary">{isRev ? "营收结构" : "毛利结构"}</Text>}>
            六大业务板块结构
          </CardHeader>
          <CardBody style={{ padding: 12 }}>
            <Stack gap={10}>
              <PieChart
                donut
                size={158}
                data={SEGMENTS.map((s) => ({
                  label: s.name,
                  value: isRev ? s.rev : s.gp,
                  tone: s.tone,
                }))}
              />
              <Table
                framed={false}
                headers={["板块", "营收占比", "毛利率"]}
                columnAlign={["left", "right", "right"]}
                rowTone={SEGMENTS.map((s) => s.tone)}
                rows={SEGMENTS.map((s) => [s.name, `${s.share.toFixed(1)}%`, `${s.gm.toFixed(1)}%`])}
              />
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Grid columns="1.35fr 1fr" gap={12} align="stretch">
        <Card>
          <CardHeader trailing={<Text size="small" tone="tertiary">行业贡献 · 客户等级 · 付款结构</Text>}>
            行业与客户资产监控
          </CardHeader>
          <CardBody style={{ padding: 12 }}>
            <Stack gap={10}>
              <BarChart
                categories={INDUSTRIES.map((i) => i.name)}
                series={[
                  {
                    name: unitLabel,
                    data: INDUSTRIES.map((i) => (isRev ? i.rev : i.gp)),
                    tone: isRev ? "info" : "success",
                  },
                ]}
                height={140}
                valueSuffix="万"
                showValues
              />
              <Grid columns={2} gap={12}>
                <UsageBar
                  total={96890.4}
                  topLeftLabel="客户等级：B级 52.1% · A级 28.5% · C级 19.4%"
                  segments={[
                    { id: "tier-b", value: 50473.6, color: "blue" },
                    { id: "tier-a", value: 27584.8, color: "green" },
                    { id: "tier-c", value: 18832.0, color: "gray" },
                  ]}
                />
                <UsageBar
                  total={96890.4}
                  topLeftLabel="付款方式：全款 40.9% · 分期 38.4% · 账期 20.7%"
                  segments={[
                    { id: "full", value: 39608.3, color: "green" },
                    { id: "inst", value: 37197.1, color: "orange" },
                    { id: "credit", value: 20085.0, color: "purple" },
                  ]}
                />
              </Grid>
            </Stack>
          </CardBody>
        </Card>

        <Stack gap={10}>
          <Callout tone="warning" title="驾驶舱核心预警">
            <Text size="small">
              华东占比达 61.9% 集中度偏高；自动化产线毛利率仅 26.66%，7月大单曾将单月综合毛利率拉低至 35.74%；8月淡季环比回落 42.4%。
            </Text>
          </Callout>
          <Card>
            <CardHeader trailing={<Text size="small" tone="tertiary">Top 5 贡献 30,915万 (31.9%)</Text>}>
              销售精英排行榜
            </CardHeader>
            <CardBody style={{ padding: 0 }}>
              <Table
                framed={false}
                striped
                headers={["姓名", "团队", "营收(万)", "毛利率", "单量"]}
                columnAlign={["left", "left", "right", "right", "right"]}
                rowTone={["success", "info", "info", "neutral", "neutral"]}
                rows={TOP_REPS.map((r) => [
                  r.name,
                  r.team,
                  r.rev.toLocaleString("zh-CN", { minimumFractionDigits: 1 }),
                  r.gm,
                  String(r.cnt),
                ])}
              />
            </CardBody>
          </Card>
        </Stack>
      </Grid>
    </Stack>
  );
}
