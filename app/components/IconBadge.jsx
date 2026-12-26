/**
 * Reusable icon container enforcing consistent shape, size, padding,
 * and background tokens across sections.
 */
export default function IconBadge({
  icon: Icon,
  variant = 'square',
  size = 'md',
  className = '',
  iconProps = {},
}) {
  const sizeClass = `icon-badge--${size}`;
  const variantClass = `icon-badge--${variant}`;

  return (
    <span
      className={`icon-badge ${variantClass} ${sizeClass} ${className}`.trim()}
      aria-hidden="true"
    >
      <Icon strokeWidth={1.9} {...iconProps} />
    </span>
  );
}
