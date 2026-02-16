import React, { useState } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { validatePatientData } from '../../utils/validation';
import { FaUser, FaPhone, FaTint, FaCalendar, FaExclamationCircle } from 'react-icons/fa';
import styles from './Modal.module.css';

const AddPatientModal = ({ show, onHide, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    bloodType: '',
    appointmentType: 'scheduled',
    appointmentDate: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
  
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const validation = validatePatientData(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsSubmitting(false);
      return;
    }
    
    try {
      await onSubmit(formData);
      
      // إعادة تعيين النموذج
      setFormData({
        name: '',
        phone: '',
        bloodType: '',
        appointmentType: 'scheduled',
        appointmentDate: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        name: '',
        phone: '',
        bloodType: '',
        appointmentType: 'scheduled',
        appointmentDate: ''
      });
      setErrors({});
      onHide();
    }
  };

  return (
    <Modal 
      show={show} 
      onHide={handleClose} 
      centered 
      dir="rtl"
      className={styles.modal}
      backdrop={isSubmitting ? 'static' : true}
      keyboard={!isSubmitting}
    >
      <Modal.Header closeButton>
        <Modal.Title className={styles.modalTitle}>
          <FaUser className={styles.titleIcon} />
          إضافة مريض جديد
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body className={styles.modalBody}>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className={styles.label}>
              <FaUser className={styles.labelIcon} />
              الاسم الكامل <span className={styles.required}>*</span>
            </Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
              placeholder="أدخل اسم المريض الكامل"
              className={styles.input}
              disabled={isSubmitting}
            />
            <Form.Control.Feedback type="invalid" className={styles.error}>
              <FaExclamationCircle /> {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className={styles.label}>
              <FaPhone className={styles.labelIcon} />
              رقم الهاتف <span className={styles.required}>*</span>
            </Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              isInvalid={!!errors.phone}
              placeholder="05xxxxxxxx"
              className={styles.input}
              maxLength={10}
              disabled={isSubmitting}
            />
            <Form.Control.Feedback type="invalid" className={styles.error}>
              <FaExclamationCircle /> {errors.phone}
            </Form.Control.Feedback>
            <Form.Text className={styles.hint}>
              رقم الهاتف يجب أن يبدأ بـ 05 ويتكون من 10 أرقام
            </Form.Text>
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className={styles.label}>
                  <FaTint className={styles.labelIcon} />
                  فصيلة الدم
                </Form.Label>
                <Form.Select
                  name="bloodType"
                  value={formData.bloodType}
                  onChange={handleChange}
                  className={styles.select}
                  disabled={isSubmitting}
                >
                  <option value="">اختر فصيلة الدم (اختياري)</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className={styles.label}>
                  نوع الحجز <span className={styles.required}>*</span>
                </Form.Label>
                <Form.Select
                  name="appointmentType"
                  value={formData.appointmentType}
                  onChange={handleChange}
                  className={styles.select}
                  disabled={isSubmitting}
                >
                  <option value="scheduled">حجز مسبق</option>
                  <option value="walkin">مباشر (Walk-in)</option>
                  <option value="emergency">حالة إسعافية</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-4">
            <Form.Label className={styles.label}>
              <FaCalendar className={styles.labelIcon} />
              تاريخ الحجز <span className={styles.required}>*</span>
            </Form.Label>
            <Form.Control
              type="date"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleChange}
              isInvalid={!!errors.appointmentDate}
              className={styles.input}
              min={new Date().toISOString().split('T')[0]}
              disabled={isSubmitting}
            />
            <Form.Control.Feedback type="invalid" className={styles.error}>
              <FaExclamationCircle /> {errors.appointmentDate}
            </Form.Control.Feedback>
          </Form.Group>

          <div className={styles.actions}>
            <Button 
              variant="secondary" 
              onClick={handleClose}
              className={styles.cancelBtn}
              disabled={isSubmitting}
            >
              إلغاء
            </Button>
            <Button 
              variant="primary" 
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'جارِ الحفظ...' : 'حفظ المريض'}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddPatientModal;
