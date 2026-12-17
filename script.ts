import * as BunnySDK from "@bunny.net/edgescript-sdk"

const homepage = "https://harleyjwilson.com"
const shortlinks = new Map([
  ["/now", `${homepage}/now/`],
  ["/resume", `${homepage}/resume.pdf`],
  ["/password", `https://xkcd.com/936/`],
  ["/linkedin", "https://www.linkedin.com/in/harleyjwilson/"],
  ["/shortlink", "https://github.com/harleyjwilson/shortlink"],
])

BunnySDK.net.http.serve((request) => {
  const { pathname } = new URL(request.url)
  return Response.redirect(shortlinks.get(pathname) ?? homepage, 302)
})
