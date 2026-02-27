import React from "react"

type HeadingProps = {
  level?: 1 | 2 | 3 | 4
  children: React.ReactNode
  className?: string
  underline?: boolean
}

export default function Heading({
  level = 2,
  children,
  className = "",
  underline = false,
}: HeadingProps) {

  const Tag = `h${level}` as React.ElementType

  return (
    <Tag
      className={className}
      style={{
        color: "var(--color-text-heading)",
        borderBottom: underline
          ? "2px solid var(--color-brand-primary)"
          : "none",
        paddingBottom: underline ? "6px" : "0",
      }}
    >
      {children}
    </Tag>
  )
}
