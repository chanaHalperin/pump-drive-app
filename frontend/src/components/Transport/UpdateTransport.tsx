import React, { useState } from "react";

import { useTranslation } from "react-i18next";

import type {
    Transport,
    UpdateTransportProps,
} from "../../types/interfaces/transport";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";

const UpdateTransport: React.FC<UpdateTransportProps> = ({
    transport: initialTransport,
    pumps,
    onSave,
}) => {
    const { t } = useTranslation();
    const [transport, setTransport] = useState<Transport>(
        () => initialTransport,
    );
    const [saving, setSaving] = useState(false);

    const handleChange = (field: keyof Transport, value: string | number) => {
        setTransport({ ...transport, [field]: value });
    };

    const handleSaveClick = async () => {
        setSaving(true);
        await onSave(transport);
        setSaving(false);
    };

    return (
        <div className="min-h-screen bg-[#f9f9f9] flex items-center justify-center px-4">
            <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-md space-y-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-center text-gray-800 border-b pb-2">
                    {t("UpdateTransport.title")}
                </h2>

                <div className="space-y-4">
                    <div className="grid gap-1.5">
                        <Label htmlFor="quantity">
                            {t("UpdateTransport.quantity")}
                        </Label>
                        <Input
                            id="quantity"
                            type="number"
                            value={transport.quantity}
                            onChange={(e) =>
                                handleChange("quantity", Number(e.target.value))
                            }
                        />
                    </div>

                    <div className="grid gap-1.5">
                        <Label>{t("UpdateTransport.pump")}</Label>
                        <Select
                            value={transport.pump}
                            onValueChange={(value) =>
                                handleChange("pump", value)
                            }
                        >
                            <SelectTrigger className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                                <SelectValue
                                    placeholder={t(
                                        "UpdateTransport.selectPump",
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent className="bg-white z-50 border border-gray-200 shadow-lg">
                                {pumps.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {[
                        "rubberHose",
                        "waiting",
                        "transfer",
                        "vibrationAmount",
                    ].map((field) => (
                        <div className="grid gap-1.5" key={field}>
                            <Label>{t(`UpdateTransport.${field}`)}</Label>
                            <Input
                                type="text"
                                value={
                                    transport[
                                        field as keyof Transport
                                    ] as string
                                }
                                onChange={(e) =>
                                    handleChange(
                                        field as keyof Transport,
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                    ))}

                    <div className="grid gap-1.5">
                        <Label>{t("UpdateTransport.driverNotes")}</Label>
                        <Textarea
                            value={transport.driverNotes}
                            onChange={(e) =>
                                handleChange("driverNotes", e.target.value)
                            }
                            rows={2}
                        />
                    </div>

                    <Button
                        onClick={handleSaveClick}
                        disabled={saving}
                        className="w-full bg-gray-600 hover:bg-gray-700"
                    >
                        {saving
                            ? t("UpdateTransport.saving")
                            : t("UpdateTransport.save")}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default UpdateTransport;
