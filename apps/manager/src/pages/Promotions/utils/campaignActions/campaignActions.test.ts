import { describe, expect, it } from 'vitest'

import { campaignActions } from './campaignActions'
import { unusedCampaignMock, usedCampaignMock } from './campaignActions.mock'

describe(campaignActions.name, () => {
  it('lets an unused active campaign be paused, edited, duplicated and ended', () => {
    expect(campaignActions({ ...unusedCampaignMock, state: 'ACTIVE' })).toEqual(
      ['pause', 'edit', 'duplicate', 'end']
    )
  })

  it('locks editing once the campaign was used', () => {
    expect(campaignActions({ ...usedCampaignMock, state: 'ACTIVE' })).toEqual([
      'pause',
      'duplicate',
      'end',
    ])
  })

  it('offers only duplicate for a paused campaign', () => {
    expect(campaignActions({ ...usedCampaignMock, state: 'PAUSED' })).toEqual([
      'duplicate',
    ])
  })

  it('offers only duplicate for an ended campaign', () => {
    expect(campaignActions({ ...usedCampaignMock, state: 'ENDED' })).toEqual([
      'duplicate',
    ])
  })

  it('offers only duplicate for an exhausted campaign', () => {
    expect(
      campaignActions({ ...usedCampaignMock, state: 'EXHAUSTED' })
    ).toEqual(['duplicate'])
  })

  it('only lets a retired free delivery campaign be ended', () => {
    expect(
      campaignActions({ type: 'FREE_DELIVERY', usageCount: 0, state: 'ACTIVE' })
    ).toEqual(['end'])
    expect(
      campaignActions({ type: 'FREE_DELIVERY', usageCount: 4, state: 'ENDED' })
    ).toEqual([])
  })
})
