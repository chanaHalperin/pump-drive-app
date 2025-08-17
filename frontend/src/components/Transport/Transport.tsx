import React from "react";

import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import type { TransportProps } from "../../types/interfaces/Order";
import { Card } from "../ui/card";
import Detail from "./Details";
import TransportButtons from "./TransportButtons";

const Transport: React.FC<TransportProps> = ({ order }) => {
    const { id } = useParams<{ id: string }>();
    const status = Number(id);
    const { t } = useTranslation();

    return (
        <Card>
            <div className="sticky top-0 bg-white z-10">
                <TransportButtons status={status} transportId={id ? id : ""} />
            </div>
            <div className="flex flex-col items-center text-center  p-4 ">
                <p className="text-xl font-bold">{t("Transport.title")}</p>
                <div className="mt-2 grid gap-2">
                    <Detail label={t("Transport.date")} value={order.date} />
                    <Detail
                        label={t("Transport.location")}
                        value={order.location}
                    />
                    <Detail
                        label={t("Transport.contact")}
                        value={`${order.contact.name}, ${order.contact.phone}`}
                    />
                    <Detail
                        label={t("Transport.customer")}
                        value={`${order.customer.name}, ${order.customer.phone}`}
                    />
                    <Detail
                        label={t("Transport.transportNumber")}
                        value={order.transportNumber}
                    />
                    <Detail
                        label={t("Transport.pumpStatus")}
                        value={order.pumpStatus}
                    />
                    <Detail
                        label={t("Transport.quantityBefore")}
                        value={order.quantityBefore}
                    />
                    <Detail
                        label={t("Transport.quantityPlus")}
                        value={order.quantityPlus}
                    />
                    <Detail
                        label={t("Transport.pumpType")}
                        value={order.pumpType}
                    />
                    <Detail
                        label={t("Transport.rubberHose")}
                        value={order.rubberHose}
                    />
                    <Detail
                        label={t("Transport.concreteType")}
                        value={order.concreteType}
                    />
                    <Detail
                        label={t("Transport.waiting")}
                        value={order.waiting ? "Yes" : "No"}
                    />
                    <Detail
                        label={t("Transport.transfer")}
                        value={order.transfer ? "Yes" : "No"}
                    />
                    <Detail
                        label={t("Transport.vibrationAmount")}
                        value={order.vibrationAmount}
                    />
                    <Detail
                        label={t("Transport.driverNotes")}
                        value={order.driverNotes}
                    />
                    <Detail
                        label={t("Transport.operationNotes")}
                        value={order.operationNotes}
                    />
                </div>
            </div>
        </Card>
    );
};

export default Transport;
