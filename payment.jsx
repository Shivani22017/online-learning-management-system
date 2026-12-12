
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Payment() {

    const location = useLocation();
    const navigate = useNavigate();

    const course = location.state?.course;

    const [method, setMethod] = useState("UPI");
    const [success, setSuccess] = useState(false);

    if (!course) {
        return (
            <div className="payment-container">
                <h2>No Course Selected!</h2>
                <button onClick={() => navigate('/courses')}>
                    Go to Courses
                </button>
            </div>
        );
    }

    return (
        <div className="payment-container">

            {!success ? (
                <div className="payment-card">

                    <h2>Payment Details</h2>

                    <h3>{course.name} Course</h3>

                    <h2>₹{course.fees}</h2>

                    <p>Select Payment Method</p>

                    <select
                        value={method}
                        onChange={(e) => setMethod(e.target.value)}
                    >
                        <option value="UPI">UPI</option>
                        <option value="Google Pay">Google Pay</option>
                        <option value="PhonePe">PhonePe</option>
                        <option value="Debit Card">Debit Card</option>
                        <option value="Credit Card">Credit Card</option>
                        <option value="Net Banking">Net Banking</option>
                    </select>

                    <button onClick={() => setSuccess(true)}>
                        Pay ₹{course.fees}
                    </button>

                    <button
                        className="back-btn"
                        onClick={() => navigate('/courses')}
                    >
                        Back to Courses
                    </button>

                </div>
            ) : (
                <div className="payment-card">

                    <h2>✓ Payment Successful!</h2>

                    <p>Course: {course.name}</p>
                    <p>Amount: ₹{course.fees}</p>
                    <p>Method: {method}</p>

                    <button
                        onClick={() => navigate('/courses', {
                            replace: true,
                            state: { paidCourseId: course.id }
                        })}
                    >
                        Continue
                    </button>

                </div>
            )}

        </div>
    );
}

export default Payment;
