/**
 * =====================================================
 * REUSABLE BUTTON COMPONENT
 * =====================================================
 * Flexible button component with multiple variants and sizes
 *
 * FEATURES:
 * - Multiple variants (primary, secondary, danger)
 * - Multiple sizes (small, medium, large)
 * - Icon support
 * - Disabled state handling
 * - Loading state support
 * - Accessibility support
 *
 * USAGE:
 * <Button>Click me</Button>
 * <Button variant="secondary" size="large" icon={<Icon />}>
 *   Action
 * </Button>
 * =====================================================
 */

import './Button.css';

/**
 * Button Component
 *
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.type - Button type (button, submit, reset)
 * @param {string} props.variant - Button style (primary, secondary, danger)
 * @param {string} props.size - Button size (small, medium, large)
 * @param {React.ReactNode} props.icon - Icon element to display
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.loading - Loading state
 * @param {function} props.onClick - Click handler
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.ariaLabel - Accessibility label
 * @returns {JSX.Element} Button element
 */
function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'medium',
  icon = null,
  disabled = false,
  loading = false,
  onClick,
  className = '',
  ariaLabel,
  ...rest
}) {
  // Build button class name
  const buttonClassName = [
    'button',
    `button--${variant}`,
    `button--${size}`,
    disabled || loading ? 'button--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={buttonClassName}
      disabled={disabled || loading}
      onClick={onClick}
      aria-label={ariaLabel}
      {...rest}
    >
      <span className="button__content">
        {/* Icon if provided */}
        {icon && <span className="button__icon">{icon}</span>}

        {/* Loading spinner or text */}
        {loading ? (
          <>
            <span className="button__spinner" aria-hidden="true" />
            {children && <span className="button__text">{children}</span>}
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
}

export default Button;
