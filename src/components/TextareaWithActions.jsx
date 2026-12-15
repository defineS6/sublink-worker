/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */

export const TextareaWithActions = (props) => {
  const {
    id,
    name,
    label,
    labelPrefix = null,
    placeholder,
    required = false,
    rows,
    model,
    variant = 'default',
    containerClass = '',
    textareaClass = '',
    labelWrapperClass = 'flex items-center justify-between mb-2',
    labelActions = [],
    labelActionsWrapperClass = 'flex gap-2',
    inlineActions = [],
    inlineActionsWrapperClass = 'flex gap-2 absolute bottom-4 right-4',
    textareaAttrs = {},
    preserveLabelSpace = true,
    children
  } = props;

  const textareaBindings = { ...textareaAttrs };
  if (model && !textareaBindings['x-model']) {
    textareaBindings['x-model'] = model;
  }
  if (required) {
    textareaBindings.required = true;
  }
  if (rows) {
    textareaBindings.rows = rows;
  }

  const classNames = [
    'w-full px-3 py-2.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200 focus:border-zinc-900 dark:focus:border-zinc-200 transition-colors resize-y placeholder-zinc-400 dark:placeholder-zinc-500',
    variant === 'mono' ? 'font-mono text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-950/60' : 'bg-zinc-50 dark:bg-zinc-950/60',
    textareaClass
  ]
    .filter(Boolean)
    .join(' ');

  const renderActions = (actionsArray) =>
    actionsArray?.length
      ? actionsArray.map((action, index) => {
          const {
            key,
            type = 'button',
            icon,
            label: actionLabel,
            hideLabelOnMobile = false,
            className: actionClass = '',
            title,
            attrs = {}
          } = action;

          return (
            <button
              type={type}
              title={title || actionLabel}
              class={actionClass}
              key={key || `${actionLabel || 'action'}-${index}`}
              {...attrs}
            >
              {icon && <i class={icon}></i>}
              {actionLabel && (
                <span class={hideLabelOnMobile ? 'hidden sm:inline' : ''}>{actionLabel}</span>
              )}
            </button>
          );
        })
      : null;

  const hasLabelContent = Boolean(label || labelPrefix);
  const hasLabelSection = Boolean(hasLabelContent || (labelActions?.length ?? 0) > 0);

  const shouldRenderPlaceholder =
    !hasLabelContent && preserveLabelSpace && (labelActions?.length ?? 0) > 0;

  return (
    <div class={`space-y-2 ${containerClass}`.trim()}>
      {hasLabelSection && (
        <div class={labelWrapperClass}>
          {hasLabelContent ? (
            <label
              for={id}
              class="block text-sm font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2"
            >
              {labelPrefix}
              {label}
            </label>
          ) : shouldRenderPlaceholder ? (
            <span></span>
          ) : null}
          {labelActions?.length ? (
            <div class={labelActionsWrapperClass}>{renderActions(labelActions)}</div>
          ) : null}
        </div>
      )}

      <div class="relative">
        <textarea id={id} name={name} placeholder={placeholder} class={classNames} {...textareaBindings}></textarea>
        {inlineActions?.length ? (
          <div class={inlineActionsWrapperClass}>{renderActions(inlineActions)}</div>
        ) : null}
      </div>

      {children}
    </div>
  );
};
