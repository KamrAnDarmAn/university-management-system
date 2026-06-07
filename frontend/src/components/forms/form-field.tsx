import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { Controller } from "react-hook-form";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "../../lib/utils";

type BaseProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  description?: string;
  className?: string;
  disabled?: boolean;
};

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
  type = "text",
  placeholder,
  disabled,
}: BaseProps<T> & {
  type?: string;
  placeholder?: string;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("space-y-2", className)}>
          <Label htmlFor={String(name)}>{label}</Label>
          <Input
            id={String(name)}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full bg-input-background"
            aria-invalid={!!fieldState.error}
            {...field}
            value={field.value ?? ""}
            onChange={(e) => {
              if (type === "number") {
                const parsed = e.target.value === "" ? 0 : e.target.valueAsNumber;
                field.onChange(Number.isNaN(parsed) ? 0 : parsed);
                return;
              }
              field.onChange(e.target.value);
            }}
          />
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          {fieldState.error && (
            <p className="text-xs text-destructive">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
}

export function FormTextarea<T extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
  placeholder,
  rows = 3,
  disabled,
}: BaseProps<T> & { placeholder?: string; rows?: number }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("space-y-2", className)}>
          <Label htmlFor={String(name)}>{label}</Label>
          <Textarea
            id={String(name)}
            rows={rows}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full bg-input-background resize-y min-h-[80px]"
            aria-invalid={!!fieldState.error}
            {...field}
            value={field.value ?? ""}
          />
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          {fieldState.error && (
            <p className="text-xs text-destructive">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
}

export function FormSelect<T extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
  placeholder = "Select an option",
  options,
  disabled,
}: BaseProps<T> & {
  placeholder?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("space-y-2", className)}>
          <Label>{label}</Label>
          <Select
            value={field.value ? String(field.value) : null}
            onValueChange={field.onChange}
            disabled={disabled}
          >
            <SelectTrigger
              className="w-full bg-input-background"
              aria-invalid={!!fieldState.error}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          {fieldState.error && (
            <p className="text-xs text-destructive">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
}

export function FormCheckbox<T extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
  disabled,
}: BaseProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex items-start gap-3 rounded-lg border p-3", className)}>
          <Checkbox
            id={String(name)}
            checked={!!field.value}
            onCheckedChange={field.onChange}
            disabled={disabled}
          />
          <div className="space-y-1">
            <Label htmlFor={String(name)} className="cursor-pointer font-medium">
              {label}
            </Label>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
            {fieldState.error && (
              <p className="text-xs text-destructive">{fieldState.error.message}</p>
            )}
          </div>
        </div>
      )}
    />
  );
}

export function FormSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-4 rounded-lg border bg-muted/30 p-4", className)}>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
    </div>
  );
}
