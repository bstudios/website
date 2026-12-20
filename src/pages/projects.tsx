import * as React from "react"
import type { HeadFC, PageProps } from "gatsby"
import { Container, Title, Text, SimpleGrid, Card, ThemeIcon, List, Group, Button, Anchor, Divider } from "@mantine/core"
import { IconBox, IconUsers, IconFileInvoice, IconShieldCheck, IconWorld, IconBrandGithub, IconCalendar, IconCategory, IconTool } from "@tabler/icons-react"
import Layout from "../components/navigation/Layout"
import { SEO } from "../components/SEO"
import * as classes from './projects.module.css';

const adamRmsFeatures = [
  {
    icon: IconBox,
    title: "Asset Management",
    description: "Track thousands of assets across multiple sites. Manage barcodes, purchase receipts, maintenance history and prevent clashing hires.",
  },
  {
    icon: IconUsers,
    title: "Crew Management",
    description: "Internal recruitment platform with self-assignment, questionnaires and CV uploads. Manage crew across all your events.",
  },
  {
    icon: IconFileInvoice,
    title: "Invoicing & Finance",
    description: "Handle invoicing and financial tracking for events. Keep on top of budgets and billing from one place.",
  },
  {
    icon: IconShieldCheck,
    title: "Security & Permissions",
    description: "Granular access controls so freelancers and staff only see what they need. Full security suite built in.",
  },
  {
    icon: IconWorld,
    title: "Public-Facing Websites",
    description: "Configurable public pages to showcase your equipment stock, optionally displaying availability and pricing to reduce enquiries.",
  },
  {
    icon: IconCalendar,
    title: "Scheduling",
    description: "Keep track of a busy organisational schedule and monitor key stats across all your projects and events.",
  },
  {
    icon: IconTool,
    title: "Maintenance & Compliance",
    description: "Raise, manage and track maintenance jobs. Handle compliance requirements such as PAT and LOLER testing.",
  },
  {
    icon: IconCategory,
    title: "Asset Categories",
    description: "Create and filter custom categories and groups of assets, with smart email notifications for groups you want to monitor.",
  },
];

const ProjectsPage: React.FC<PageProps> = () => {
  return (
    <Layout>
      <Container size="lg" className={classes.root}>
        <Title ta="center" mb="sm">Our Projects</Title>
        <Text c="dimmed" ta="center" mb="xl" maw={600} mx="auto">
          Software built by Bithell Studios.
        </Text>

        <Divider my="xl" />

        <Group justify="space-between" align="flex-start" mb="xl" wrap="wrap">
          <div>
            <Title order={2} mb="xs">AdamRMS</Title>
            <Text c="dimmed" maw={600}>
              An advanced Rental Management System for Theatre, AV &amp; Broadcast. AdamRMS is an all-in-one
              hosted solution for bringing together equipment, teams, and management. We run the servers,
              back up your data every day, and support you along the way.
            </Text>
          </div>
          <Group gap="sm" mt={{ base: "md", sm: 0 }}>
            <Anchor href="https://adam-rms.com" target="_blank" underline="never">
              <Button variant="filled">Visit adam-rms.com</Button>
            </Anchor>
            <Anchor href="https://adam-rms.com/en/pricing/usd" target="_blank" underline="never">
              <Button variant="light">View pricing</Button>
            </Anchor>
          </Group>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg" mb="xl">
          {adamRmsFeatures.map((feature) => (
            <Card key={feature.title} shadow="sm" radius="md" padding="lg" withBorder className={classes.card}>
              <ThemeIcon variant="light" size={44} radius="md" mb="sm">
                <feature.icon size={24} stroke={1.5} />
              </ThemeIcon>
              <Text fw={500} mb="xs">{feature.title}</Text>
              <Text fz="sm" c="dimmed">{feature.description}</Text>
            </Card>
          ))}
        </SimpleGrid>

        <Card shadow="sm" radius="md" padding="xl" withBorder>
          <Title order={3} mb="md">Pricing</Title>
          <List spacing="sm">
            <List.Item>
              <Text component="span" fw={500}>Hosted Plans</Text> — Paid plans for organisations of every size, hosted and supported by us. Larger plans add email or priority support.
            </List.Item>
            <List.Item>
              <Text component="span" fw={500}>Free Trial</Text> — Every paid plan starts with a 7-day free trial, and there is a demo to try first.
            </List.Item>
            <List.Item>
              <Text component="span" fw={500}>Student Societies</Text> — Student societies can apply to use AdamRMS free of charge on the Student plan.
            </List.Item>
            <List.Item>
              <Text component="span" fw={500}>Larger Organisations</Text> — Contact sales for enterprise plans and single sign-on.
            </List.Item>
          </List>
        </Card>

        <Card radius="md" padding="xl" withBorder mt="lg">
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <div>
              <Title order={4} mb="xs">AdamRMS Open Source</Title>
              <Text fz="sm" c="dimmed" maw={640}>
                From 2019 to 2026 the original AdamRMS codebase ran both the hosted service and self-hosted installations.
                The hosted service now runs on a new version of AdamRMS, a separate product built on different code.
                The original codebase continues as AdamRMS Open Source under the AGPLv3: you host it yourself, and its
                community looks after it, with help on GitHub rather than from us.
              </Text>
            </div>
            <Anchor href="https://github.com/adam-rms/adam-rms" target="_blank" underline="never">
              <Button variant="default" leftSection={<IconBrandGithub size={18} />}>AdamRMS Open Source</Button>
            </Anchor>
          </Group>
        </Card>

        <Divider my="xl" />

        <Title order={2} ta="center" mb="sm">Telemetry & Analytics</Title>
        <Text c="dimmed" ta="center" maw={600} mx="auto" mb="md">
          We operate a transparent telemetry platform for monitoring the health and usage of our products.
        </Text>
        <Group justify="center">
          <Anchor href="https://telemetry.bithell.studio" target="_blank" underline="never">
            <Button variant="light">View Telemetry Dashboard</Button>
          </Anchor>
        </Group>
      </Container>
    </Layout>
  )
}

export default ProjectsPage

export const Head: HeadFC = ({ location }) => (
  <SEO title="Projects" pathname={location.pathname} description="Software projects built by Bithell Studios, including AdamRMS — a hosted rental management system for Theatre, AV and Broadcast." />
)
