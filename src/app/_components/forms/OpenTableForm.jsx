"use client";

import Image from "next/image";
import { Formik } from 'formik';
import AppData from "@data/app.json";
import { fetchPageClient, useFields, readVunoraVisitorId } from "../../../lib/vunora";
import { useLocale } from "next-intl";

const OpenTableForm = () => {
  const { data: cmsPage } = fetchPageClient("reservation-2", { locale: useLocale(), visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  return (
    <>
        {/* contact form */}
        <Formik
        initialValues = {{ email: '', first_name: '', last_name: '', time: '', startDate: '', person: '', message: '' }}
        validate = { values => {
            const errors = {};
            if (!values.email) {
                errors.email = 'Required';
            } else if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
            ) {
                errors.email = 'Invalid email address';
            }
            return errors;
        }}
        onSubmit = {( values, { setSubmitting } ) => {
            setSubmitting(true);
            return true;
        }}
        >
        {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
            /* and other goodies */
        }) => (
            <form id="reservationForm" method="get" className="tst-opentable-form" action={AppData.settings.openTable.actionUrl} target="_blank">
            <div className="row">
                <div className="col-12 col-md-4">
                    <select name="partySize">
                        <option value="1">{f.open_table_form_text_1 ?? '1 Person'}</option>
                        <option value="2" defaultValue="selected">{f.open_table_form_text_2 ?? '2 People'}</option>
                        <option value="3">{f.open_table_form_text_3 ?? '3 People'}</option>
                        <option value="4">{f.open_table_form_text_4 ?? '4 People'}</option>
                        <option value="5">{f.open_table_form_text_5 ?? '5 People'}</option>
                        <option value="6">{f.open_table_form_text_6 ?? '6 People'}</option>
                        <option value="7">{f.open_table_form_text_7 ?? '7 People'}</option>
                        <option value="8">{f.open_table_form_text_8 ?? '8 People'}</option>
                        <option value="9">{f.open_table_form_text_9 ?? '9 People'}</option>
                        <option value="10">{f.open_table_form_text_10 ?? '10 People'}</option>
                        <option value="11">{f.open_table_form_text_11 ?? '11 People'}</option>
                        <option value="12">{f.open_table_form_text_12 ?? '12 People'}</option>
                        <option value="13">{f.open_table_form_text_13 ?? '13 People'}</option>
                        <option value="14">{f.open_table_form_text_14 ?? '14 People'}</option>
                        <option value="15">{f.open_table_form_text_15 ?? '15 People'}</option>
                        <option value="16">{f.open_table_form_text_16 ?? '16 People'}</option>
                        <option value="17">{f.open_table_form_text_17 ?? '17 People'}</option>
                        <option value="18">{f.open_table_form_text_18 ?? '18 People'}</option>
                        <option value="19">{f.open_table_form_text_19 ?? '19 People'}</option>
                        <option value="20">{f.open_table_form_text_20 ?? '20 People'}</option>
                        <option value="21">{f.open_table_form_text_21 ?? 'Larger party'}</option>
                    </select>
                </div>
                <div className="col-12 col-md-4">
                    <div className="datepicker__container">
                        <input 
                            type="date" 
                            name="startDate"
                            required="required"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.date} 
                        />
                    </div>
                </div>
                <div className="col-12 col-md-4">
                    <select name="ResTime">
                        <option value="8:00am">{f.open_table_form_text_23 ?? '8:00 am'}</option>
                        <option value="8:30am">{f.open_table_form_text_25 ?? '8:30 am'}</option>
                        <option value="9:00am">{f.open_table_form_text_27 ?? '9:00 am'}</option>
                        <option value="9:30am">{f.open_table_form_text_29 ?? '9:30 am'}</option>
                        <option value="10:00am">{f.open_table_form_text_31 ?? '10:00 am'}</option>
                        <option value="10:30am">{f.open_table_form_text_33 ?? '10:30 am'}</option>
                        <option value="11:00am">{f.open_table_form_text_35 ?? '11:00 am'}</option>
                        <option value="11:30am">{f.open_table_form_text_37 ?? '11:30 am'}</option>
                        <option value="12:00pm">{f.open_table_form_text_39 ?? '12:00 pm'}</option>
                        <option value="12:30pm">{f.open_table_form_text_41 ?? '12:30 pm'}</option>
                        <option value="1:00pm">{f.open_table_form_text_43 ?? '1:00 pm'}</option>
                        <option value="1:30pm">{f.open_table_form_text_45 ?? '1:30 pm'}</option>
                        <option value="2:00pm">{f.open_table_form_text_46 ?? '2:00 pm'}</option>
                        <option value="2:30pm">{f.open_table_form_text_47 ?? '2:30 pm'}</option>
                        <option value="3:00pm">{f.open_table_form_text_49 ?? '3:00 pm'}</option>
                        <option value="3:30pm">{f.open_table_form_text_51 ?? '3:30 pm'}</option>
                        <option value="4:00pm">{f.open_table_form_text_53 ?? '4:00 pm'}</option>
                        <option value="4:30pm">{f.open_table_form_text_55 ?? '4:30 pm'}</option>
                        <option value="5:00pm">{f.open_table_form_text_57 ?? '5:00 pm'}</option>
                        <option value="5:30pm">{f.open_table_form_text_59 ?? '5:30 pm'}</option>
                        <option value="6:00pm">{f.open_table_form_text_61 ?? '6:00 pm'}</option>
                        <option value="6:30pm">{f.open_table_form_text_63 ?? '6:30 pm'}</option>
                        <option value="7:00pm" defaultValue="selected">{f.open_table_form_text_65 ?? '7:00 pm'}</option>
                        <option value="7:30pm">{f.open_table_form_text_67 ?? '7:30 pm'}</option>
                        <option value="8:00pm">{f.open_table_form_text_69 ?? '8:00 pm'}</option>
                        <option value="8:30pm">{f.open_table_form_text_71 ?? '8:30 pm'}</option>
                        <option value="9:00pm">{f.open_table_form_text_73 ?? '9:00 pm'}</option>
                        <option value="9:30pm">{f.open_table_form_text_75 ?? '9:30 pm'}</option>
                        <option value="10:00pm">{f.open_table_form_text_77 ?? '10:00 pm'}</option>
                        <option value="10:30pm">{f.open_table_form_text_79 ?? '10:30 pm'}</option>
                        <option value="11:00pm">{f.open_table_form_text_81 ?? '11:00 pm'}</option>
                        <option value="11:30pm">{f.open_table_form_text_83 ?? '11:30 pm'}</option>
                    </select>
                </div>
            </div>
            <div className="text-center">
                <button className="tst-btn" type="submit" name="button"><span>{f.open_table_form_text_84 ?? 'Reserve a table'}</span></button>
                <p className="tst-powered d-center tst-p-15-0">
                    {f.open_table_form_para_1 ?? '* Powered by'} 
                    <Image src="/img/ui/icons/opentable.svg" alt={f.open_table_form_image_alt_1 ?? 'OpenTable'} width={80} height={20} />
                </p>
            </div>
            
            <input type="hidden" name="RestaurantID" value={AppData.settings.openTable.restaurantID} />
            <input type="hidden" name="rid" value={AppData.settings.openTable.restaurantID} />
            <input type="hidden" name="GeoID" value={AppData.settings.openTable.geoID} />
            <input type="hidden" name="txtDateFormat" value="MM/dd/yyyy" />
            <input type="hidden" name="RestaurantReferralID" value={AppData.settings.openTable.restaurantID} />
            <input type="hidden" name="lang" value={AppData.settings.openTable.lang} />
        </form>
        )}
        </Formik>
        {/* contact form end */}
    </>
  );
};
export default OpenTableForm;