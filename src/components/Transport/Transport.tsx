import React from 'react';
import { useTranslation } from "react-i18next";
import { useParams } from 'react-router-dom';

import TransportButtons from './TransportButtons';
import { Card } from '../ui/card';
import type { TransportProps } from '../../types/interfaces/Order';

const Transport: React.FC<TransportProps> = ({ order }) => {
  const { id } = useParams<{ id: string }>();
  const status = Number(id);
  const { t } = useTranslation();
  const formatValue = (value: string | Date | number | null | undefined): string => 
    value == null || value === 0 ? 'None' : String(value);
  
  return (
    <Card>
      <div className="sticky top-0 bg-white z-10">
        <TransportButtons status={status} />
      </div>
      <div className='flex flex-col items-center text-center  p-4 '>
        <p className='text-xl font-bold'>{t("Transport.title")}</p>
        <div className="mt-2 grid gap-2">
          <p className='font-bold'>{t("Transport.date")}
            <p className='font-thin'> {formatValue(order.date)}</p>
          </p>
          <p className='font-bold'>{t("Transport.location")}
            <p className='font-thin'> {formatValue(order.location)}</p>
          </p>
          <p className='font-bold'>{t("Transport.contact")}
            <p className='font-thin'>{formatValue(order.contact.name)},</p>
            <p className='font-thin'>{formatValue(order.contact.phone)}</p>
          </p >
          <p className='font-bold'>{t("Transport.customer")}
            <p className='font-thin'>{formatValue(order.customer.name)}, </p>
            <p className='font-thin'>{formatValue(order.customer.phone)}</p>
          </p>
          <p className='font-bold'>{t("Transport.transportNumber")}
            <p className='font-thin'>{formatValue(order.transportNumber)}</p>
          </p>
          <p className='font-bold'>{t("Transport.pumpStatus")}
            <p className='font-thin'>{formatValue(order.pumpStatus)}</p>
          </p>
          <p className='font-bold'> {t("Transport.quantityBefore")}
            <p className='font-thin'>{formatValue(order.quantityBefore)}</p>
          </p >
          <p className='font-bold'>{t("Transport.quantityPlus")}
            <p className='font-thin'>{formatValue(order.quantityPlus)}</p>
          </p>
          <p className='font-bold'>{t("Transport.pumpType")}
            <p className='font-thin'>{formatValue(order.pumpType)}</p>
          </p>
          <p className='font-bold'>{t("Transport.rubberHose")}
            <p className='font-thin'>{formatValue(order.rubberHose)}</p>
          </p>
          <p className='font-bold'>{t("Transport.concreteType")}
            <p className='font-thin'>{formatValue(order.concreteType)}</p>
          </p>
          <p className='font-bold'>{t("Transport.waiting")}
            <p className='font-thin'>{formatValue(order.waiting ? 'Yes' : 'No')}</p>
          </p>
          <p className='font-bold'>{t("Transport.transfer")}
            <p className='font-thin'>{formatValue(order.transfer ? 'Yes' : 'No')}</p>
          </p>
          <p className='font-bold'>{t("Transport.vibrationAmount")}
            <p className='font-thin'>{formatValue(order.vibrationAmount)}</p>
            
          </p>
          <p className='font-bold'>{t("Transport.driverNotes")}
            <p className='font-thin'>{formatValue(order.driverNotes)}</p>
          </p>
          <p className='font-bold'>{t("Transport.operationNotes")}
            <p className='font-thin'>{formatValue(order.operationNotes)}</p>
          </p>
        </div>
      </div>
    </Card>
  );
};

export default Transport;