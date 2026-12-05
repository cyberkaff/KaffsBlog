export function onRouteDidUpdate({location, previousLocation}) {
  if (previousLocation && location.pathname !== previousLocation.pathname) {
    window.goatcounter?.count?.({path: location.pathname});
  }
}