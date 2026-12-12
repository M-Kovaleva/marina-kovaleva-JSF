import BackLink from './BackLink'

interface ErrorMessageProps {
  message: string
  backTo?: string
  backLabel?: string
}

/**
 * Shows an error alert. When `backTo` is given, a link below the alert
 * gives the user a way back, e.g. to the catalog.
 */
function ErrorMessage({ message, backTo, backLabel = 'Back to catalog' }: ErrorMessageProps) {
  return (
    <div className="container py-5">
      <div className="alert alert-danger" role="alert">
        Error: {message}
      </div>
      {backTo && <BackLink to={backTo}>{backLabel}</BackLink>}
    </div>
  )
}

export default ErrorMessage
