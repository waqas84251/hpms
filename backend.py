"""
Hospital Patient Management System - Backend
DSA Implementation: Queue and Priority Queue

Data Structures Used:
1. Queue (collections.deque) - For normal patients (FIFO)
2. Priority Queue (heapq) - For emergency patients (Priority-based)

Time Complexity Analysis:
- Add Normal Patient: O(1)
- Add Emergency Patient: O(log n)
- Serve Next Patient: O(log n) for emergency, O(1) for normal
- View Waiting List: O(n)
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from collections import deque
import heapq
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Data Structures
normal_queue = deque()  # Queue for normal patients (FIFO)
emergency_heap = []  # Priority Queue for emergency patients (Min-Heap, inverted priority)
patient_counter = 0  # Auto-increment patient ID


class Patient:
    """Patient class to store patient information"""
    
    def __init__(self, patient_id, name, age, patient_type, severity=None):
        self.patient_id = patient_id
        self.name = name
        self.age = age
        self.patient_type = patient_type
        self.severity = severity  # Only for emergency patients (1-10)
        self.timestamp = datetime.now().strftime("%H:%M:%S")
    
    def to_dict(self):
        """Convert patient object to dictionary"""
        return {
            'patient_id': self.patient_id,
            'name': self.name,
            'age': self.age,
            'patient_type': self.patient_type,
            'severity': self.severity,
            'timestamp': self.timestamp
        }
    
    def __lt__(self, other):
        """Compare patients for priority queue (higher severity = higher priority)"""
        # Negate severity for max-heap behavior (higher severity served first)
        return self.severity > other.severity


@app.route('/')
def home():
    """Home route"""
    return jsonify({
        'message': 'Hospital Patient Management System API',
        'status': 'running'
    })


@app.route('/add_patient', methods=['POST'])
def add_patient():
    """
    Add a new patient to the appropriate queue
    Time Complexity: O(1) for normal, O(log n) for emergency
    """
    global patient_counter
    
    try:
        data = request.json
        
        # Validation
        if not data.get('name') or not data.get('age') or not data.get('patient_type'):
            return jsonify({
                'success': False,
                'message': 'Missing required fields: name, age, or patient_type'
            }), 400
        
        # Validate age
        try:
            age = int(data['age'])
            if age <= 0 or age > 150:
                return jsonify({
                    'success': False,
                    'message': 'Invalid age. Must be between 1 and 150'
                }), 400
        except ValueError:
            return jsonify({
                'success': False,
                'message': 'Age must be a valid number'
            }), 400
        
        patient_type = data['patient_type'].lower()
        
        # Increment patient ID
        patient_counter += 1
        
        if patient_type == 'emergency':
            # Validate severity for emergency patients
            if not data.get('severity'):
                return jsonify({
                    'success': False,
                    'message': 'Severity level required for emergency patients'
                }), 400
            
            try:
                severity = int(data['severity'])
                if severity < 1 or severity > 10:
                    return jsonify({
                        'success': False,
                        'message': 'Severity must be between 1 and 10'
                    }), 400
            except ValueError:
                return jsonify({
                    'success': False,
                    'message': 'Severity must be a valid number'
                }), 400
            
            # Create emergency patient and add to priority queue
            patient = Patient(
                patient_id=f'E{patient_counter:03d}',
                name=data['name'],
                age=age,
                patient_type='Emergency',
                severity=severity
            )
            
            # Add to priority queue (O(log n))
            heapq.heappush(emergency_heap, patient)
            
            return jsonify({
                'success': True,
                'message': f'Emergency patient {patient.name} added with severity {severity}',
                'patient': patient.to_dict()
            })
        
        elif patient_type == 'normal':
            # Create normal patient and add to queue
            patient = Patient(
                patient_id=f'N{patient_counter:03d}',
                name=data['name'],
                age=age,
                patient_type='Normal'
            )
            
            # Add to queue (O(1))
            normal_queue.append(patient)
            
            return jsonify({
                'success': True,
                'message': f'Normal patient {patient.name} added to queue',
                'patient': patient.to_dict()
            })
        
        else:
            return jsonify({
                'success': False,
                'message': 'Invalid patient type. Must be "emergency" or "normal"'
            }), 400
    
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Error adding patient: {str(e)}'
        }), 500


@app.route('/serve_next', methods=['GET'])
def serve_next():
    """
    Serve the next patient (Emergency patients have priority)
    Time Complexity: O(log n) for emergency, O(1) for normal
    """
    try:
        # Check if emergency queue has patients (priority)
        if emergency_heap:
            # Serve emergency patient (O(log n))
            patient = heapq.heappop(emergency_heap)
            return jsonify({
                'success': True,
                'message': f'Serving emergency patient: {patient.name} (Severity: {patient.severity})',
                'patient': patient.to_dict(),
                'queue_type': 'Emergency'
            })
        
        # If no emergency patients, serve normal patient
        elif normal_queue:
            # Serve normal patient (O(1))
            patient = normal_queue.popleft()
            return jsonify({
                'success': True,
                'message': f'Serving normal patient: {patient.name}',
                'patient': patient.to_dict(),
                'queue_type': 'Normal'
            })
        
        # No patients waiting
        else:
            return jsonify({
                'success': False,
                'message': 'No patients waiting in queue'
            }), 404
    
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Error serving patient: {str(e)}'
        }), 500


@app.route('/waiting_list', methods=['GET'])
def waiting_list():
    """
    Get all waiting patients
    Time Complexity: O(n)
    """
    try:
        # Sort emergency patients by severity (highest first)
        emergency_patients = sorted(
            [p.to_dict() for p in emergency_heap],
            key=lambda x: x['severity'],
            reverse=True
        )
        
        # Normal patients in FIFO order
        normal_patients = [p.to_dict() for p in normal_queue]
        
        return jsonify({
            'success': True,
            'emergency_patients': emergency_patients,
            'normal_patients': normal_patients,
            'total_emergency': len(emergency_patients),
            'total_normal': len(normal_patients),
            'total_waiting': len(emergency_patients) + len(normal_patients)
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Error fetching waiting list: {str(e)}'
        }), 500


@app.route('/stats', methods=['GET'])
def get_stats():
    """
    Get queue statistics
    Time Complexity: O(1)
    """
    return jsonify({
        'success': True,
        'emergency_count': len(emergency_heap),
        'normal_count': len(normal_queue),
        'total_patients': len(emergency_heap) + len(normal_queue),
        'total_registered': patient_counter
    })


@app.route('/clear_queues', methods=['POST'])
def clear_queues():
    """
    Clear all queues (for testing purposes)
    Time Complexity: O(1)
    """
    global patient_counter
    
    normal_queue.clear()
    emergency_heap.clear()
    patient_counter = 0
    
    return jsonify({
        'success': True,
        'message': 'All queues cleared successfully'
    })


if __name__ == '__main__':
    print("=" * 60)
    print("Hospital Patient Management System - Backend Server")
    print("=" * 60)
    print("\nData Structures Used:")
    print("1. Queue (deque) - Normal Patients (FIFO)")
    print("2. Priority Queue (heapq) - Emergency Patients (Priority-based)")
    print("\nTime Complexity:")
    print("- Add Normal Patient: O(1)")
    print("- Add Emergency Patient: O(log n)")
    print("- Serve Next: O(log n) for emergency, O(1) for normal")
    print("- View Waiting List: O(n)")
    print("\nServer running on http://localhost:5000")
    print("=" * 60)
    
    app.run(debug=True, port=5000)
