import rawData from './bw2026.json'

export interface Slot {
  time: string
  activity: string
  location: string
  note: string
  priority?: string
}

export interface ScheduleDay {
  label: string
  slots: Slot[]
}

export interface Image {
  desc: string
  url: string
  local_path: string
}

export interface Freebie {
  name: string
  rule?: string
  count?: number
}

export interface Merch {
  name: string
  price?: number
  currency?: string
  quantity?: number
  note?: string
}

export interface Booth {
  name: string
  booth_id: string
  area: string
  days?: string[]
  opus_link?: string
  images?: Image[]
  merchandise?: Merch[]
  freebies?: Freebie[]
  activities?: string[]
  note?: string
}

export interface UpEvent {
  type: string
  name: string
  date: string
  time: string
  location: string
  note?: string
  rule?: string
}

export interface UP {
  display_name: string
  opus_links?: string[]
  images?: Image[]
  booths?: Booth[]
  events?: UpEvent[]
  live?: {
    name: string
    date: string
    time: string
    location: string
    note?: string
  }
}

export interface Exhibitor {
  display_name: string
  opus_link?: string
  ext_link?: string
  booth_id: string
  area: string
  days?: string[]
  hours?: string
  priority?: string
  activities?: string[]
  freebies?: Freebie[]
  merchandise?: Merch[]
  images?: Image[]
  shop_note?: string
  user_plan?: string
  up_guests?: {
    name: string
    date: string
    time: string
    want_photo?: boolean
  }[]
  events?: {
    date: string
    time: string
    activity: string
  }[]
  note?: string
}

export interface TicketShop {
  name: string
  location?: string
  booth?: string
  hours: string
}

export interface Tickets {
  combo_ticket: {
    name: string
    use_date: string
    includes: string
    limited: boolean
    gift: {
      name: string
      bml_shops: TicketShop[]
      method: string
      limit: string
      window: string
      warning: string
      bml_shop_opus?: string
    }
  }
  merch_prepurchase: {
    name: string
    sale_period: string
    status: string
    eligible: string
    links: { combo: string; bml: string }
    pickup: {
      time: string
      locations: TicketShop[]
      method: string
      note?: string
    }
  }
}

export interface BWData {
  meta: {
    event: string
    venue: string
    venue_address: string
    transport: { metro: string; driving: string }
    dates: string[]
    tencent_doc: string
    last_updated: string
  }
  tickets: Tickets
  exhibitors: Record<string, Exhibitor>
  ups: Record<string, UP>
  schedule: Record<string, ScheduleDay>
}

export const DATA = rawData as unknown as BWData
