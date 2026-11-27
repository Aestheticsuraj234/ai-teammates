import { cn } from "cn"
import { RiLoaderLine } from "@remixicon/react"

// Remix icons type `children` as `never`, so it is omitted from the svg props.
function Spinner({
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children">) {
  return (
    <RiLoaderLine data-slot="spinner" role="status" aria-label="Loading" className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
