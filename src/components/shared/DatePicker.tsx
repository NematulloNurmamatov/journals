'use client';

import { DatePicker as AntDatePicker } from 'antd';
import dayjs from 'dayjs';
import moment from 'moment';

/**
 * Custom DatePicker wrapper that adapts Moment.js for Ant Design's Day.js-based DatePicker.
 * This allows using Moment objects in the application while satisfying Ant Design's internal requirement for Day.js.
 */

const DatePicker = (props: any) => {
    const { value, onChange, ...rest } = props;

    // Convert value from Moment (or other) to Dayjs for Antd
    const internalValue = value ? dayjs(value) : null;

    // Convert onChange result from Dayjs back to Moment for the app
    const handleChange = (date: any, dateString: string | string[]) => {
        if (onChange) {
            const momentDate = date ? moment(date.toDate()) : null;
            onChange(momentDate, dateString);
        }
    };

    return (
        <AntDatePicker
            {...rest}
            value={internalValue}
            onChange={handleChange}
        />
    );
};

export default DatePicker;
