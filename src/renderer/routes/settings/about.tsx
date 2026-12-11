import { Anchor, Flex, Text, UnstyledButton } from '@mantine/core'
import { IconArrowUpRight, IconChevronDown, IconMessageReport } from '@tabler/icons-react'
import { createFileRoute } from '@tanstack/react-router'
import { type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { ICON_SIZE, ICON_STROKE_WIDTH } from '@/components/common/IconButton'
import { ScalableIcon } from '@/components/common/ScalableIcon'
import { SettingSwitchRow, SettingsPage, SettingsSection, useSettingsDensity } from '@/components/settings/SettingsLayout'
import { AppVersionHeader, UpdateStatusCard } from '@/components/settings/UpdateStatus'
import { useIsSmallScreen } from '@/hooks/useScreenChange'
import useVersion from '@/hooks/useVersion'
import platform from '@/platform'
import { useLanguage, useSettingsStore } from '@/stores/settingsStore'
import { PRIVACY_URL, SUPPORT_URL, TERMS_URL, isPlaceholderUrl } from '@shared/brand'

export const Route = createFileRoute('/settings/about')({
  component: RouteComponent,
})

export function RouteComponent() {
  const { t } = useTranslation()
  const version = useVersion()
  const language = useLanguage()
  const autoLaunch = useSettingsStore((s) => s.autoLaunch)
  const autoUpdate = useSettingsStore((s) => s.autoUpdate)
  const betaUpdate = useSettingsStore((s) => s.betaUpdate)
  const setSettings = useSettingsStore((s) => s.setSettings)
  const isSmallScreen = useIsSmallScreen()

  return (
    <SettingsPage title={t('About & Updates')} description={t('Version, updates and startup behavior.')}>
      <div className="flex flex-col gap-md">
        <AppVersionHeader version={version.version} />
        <UpdateStatusCard language={language} needCheckUpdate={version.needCheckUpdate} />
      </div>
      {platform.type === 'desktop' && (
        <SettingsSection title={t('Startup & updates')}>
          {/* biome-ignore lint/nursery/useUniqueElementIds: Setting ids are stable settings-search anchors. */}
          <SettingSwitchRow
            settingId="auto-launch"
            label={t('Launch at system startup')}
            checked={autoLaunch}
            onChange={(checked) => setSettings({ autoLaunch: checked })}
          />
          {/* biome-ignore lint/nursery/useUniqueElementIds: Setting ids are stable settings-search anchors. */}
          <SettingSwitchRow
            settingId="auto-update"
            label={t('Automatic updates')}
            checked={autoUpdate}
            onChange={(checked) => setSettings({ autoUpdate: checked })}
          />
          {/* biome-ignore lint/nursery/useUniqueElementIds: Setting ids are stable settings-search anchors. */}
          <SettingSwitchRow
            settingId="beta-update"
            label={t('Beta updates')}
            description={t('Get new features earlier; beta builds may be less stable.')}
            checked={betaUpdate}
            onChange={(checked) => setSettings({ betaUpdate: checked })}
          />
        </SettingsSection>
      )}
      {!isPlaceholderUrl(SUPPORT_URL) && (
        <SettingsSection title={t('Help & feedback')}>
          <LinkRow
            icon={rowIcon(IconMessageReport)}
            label={t('Enterprise Support')}
            onClick={() => platform.openLink(SUPPORT_URL)}
          />
        </SettingsSection>
      )}
      {(!isPlaceholderUrl(PRIVACY_URL) || !isPlaceholderUrl(TERMS_URL)) && (
        <Flex
          gap={isSmallScreen ? 20 : 'md'}
          wrap="wrap"
          justify={isSmallScreen ? 'center' : undefined}
          px="xxs"
          pb="md"
        >
          {!isPlaceholderUrl(PRIVACY_URL) && (
            <FooterLink href={PRIVACY_URL}>{t('Privacy Policy')}</FooterLink>
          )}
          {!isPlaceholderUrl(TERMS_URL) && <FooterLink href={TERMS_URL}>{t('User Terms')}</FooterLink>}
        </Flex>
      )}
    </SettingsPage>
  )
}

/** A real link, so it is focusable and opens with Enter; the platform opens it like other external links. */
function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const isSmallScreen = useIsSmallScreen()
  return (
    <Anchor
      href={href}
      target="_blank"
      fz={isSmallScreen ? 13 : 12}
      c={isSmallScreen ? 'chatbox-secondary' : 'chatbox-tertiary'}
      underline="hover"
      onClick={(event) => {
        event.preventDefault()
        platform.openLink(href)
      }}
    >
      {children}
    </Anchor>
  )
}

/**
 * A row that opens a page or toggles content; the whole row is the button. It reuses the settings
 * row classes so it keeps the section's padding and hairline separators.
 */
function LinkRow({
  icon,
  label,
  description,
  meta,
  expanded,
  onClick,
}: {
  icon: ReactNode
  label: ReactNode
  description?: ReactNode
  meta?: string
  /** Set for a row that expands content in place; it then shows a chevron instead of the external-link arrow. */
  expanded?: boolean
  onClick: () => void
}) {
  const density = useSettingsDensity()
  return (
    <UnstyledButton
      data-density={density}
      aria-expanded={expanded}
      onClick={onClick}
      className="settings-row flex w-full min-w-0 flex-col text-left transition-colors first:rounded-t-[inherit] last:rounded-b-[inherit] hover:bg-chatbox-background-secondary"
    >
      <div className="settings-row-main">
        <Flex align="center" gap="sm" className="settings-row-label min-w-0">
          <Flex className="flex-none text-chatbox-tint-secondary">{icon}</Flex>
          <div className="min-w-0">
            <Text fz={14} fw={500} lh="20px" c="chatbox-primary">
              {label}
            </Text>
            {description && (
              <Text fz={12} lh="18px" c="chatbox-tertiary" truncate>
                {description}
              </Text>
            )}
          </div>
        </Flex>
        <Flex align="center" gap="xs" className="settings-row-control">
          {meta && (
            <Text fz={12} lh="18px" c="chatbox-tertiary">
              {meta}
            </Text>
          )}
          <ScalableIcon
            icon={expanded === undefined ? IconArrowUpRight : IconChevronDown}
            size={ICON_SIZE.inline}
            strokeWidth={ICON_STROKE_WIDTH}
            className={`text-chatbox-tint-tertiary transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </Flex>
      </div>
    </UnstyledButton>
  )
}

const rowIcon = (icon: typeof IconMessageReport) => (
  <ScalableIcon icon={icon} size={ICON_SIZE.inline} strokeWidth={ICON_STROKE_WIDTH} />
)
