import { geolocation, next } from '@vercel/functions'

export default function middleware(request) {
  const { country = 'unknown', city = 'unknown' } = geolocation(request)
  return next({
    headers: {
      'x-middleware': 'active',
      'x-visitor-country': country,
      'x-visitor-city': city,
    },
  })
}

export const config = {
  matcher: ['/((?!assets/|favicon.svg).*)'],
}
