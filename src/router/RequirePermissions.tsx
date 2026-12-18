import { Outlet } from "react-router"
import { PageSpinner } from "@/components/PageSpinner/PageSpinner"
import useHasPermission from "@/hooks/useHasPermission"
import NotAuthorizedPage from "@/pages/auth/NotAuthorizedPage"

type Props = {
  /** You need at least one of these. */
  requiredPermissions: components["schemas"]["PermissionsEnum"][]
}

/**
 * A layout route for the pages you need a permission for (after
 * top-frontend-v2): its child routes are only shown with the permission.
 * Without it the 403 page is shown, on the same URL.
 */
export default function RequirePermissions({ requiredPermissions }: Props) {
  const [hasPermission, isBusy] = useHasPermission(requiredPermissions)

  if (isBusy) {
    return <PageSpinner />
  }

  if (!hasPermission) {
    return <NotAuthorizedPage />
  }

  return <Outlet />
}
