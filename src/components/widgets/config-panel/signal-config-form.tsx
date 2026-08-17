import Form from "@rjsf/shadcn";
import type { RJSFSchema, UiSchema } from "@rjsf/utils";
import validator from "@rjsf/validator-ajv8";
import type { SignalConfig, SignalDefinition } from "../types/widgets";

type SignalConfigFormProps = {
    definition: SignalDefinition;
    config: SignalConfig;
    onChange: (config: SignalConfig) => void;
};

export function SignalConfigForm({
    definition,
    config,
    onChange,
}: SignalConfigFormProps) {
    if (!definition.schema) return null;

    return (
        <Form
            schema={definition.schema as RJSFSchema}
            uiSchema={definition.uiSchema as UiSchema}
            validator={validator}
            formData={config}
            onChange={(e) => onChange(e.formData as SignalConfig)}
            omitExtraData
            liveOmit
            showErrorList={false}
        >
            <div className="hidden" />
        </Form>
    );
}
