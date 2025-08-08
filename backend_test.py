#!/usr/bin/env python3
"""
Zentech Backend API Testing Suite
Tests all backend endpoints for the Zentech website
"""

import requests
import sys
import json
from datetime import datetime

class ZentechAPITester:
    def __init__(self, base_url="https://7b8e21eb-d2f4-46f8-b469-9097dcae1734.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.contact_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if not endpoint.startswith('http') else endpoint
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ PASSED - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    print(f"   Response: {response.text[:200]}...")
                    return True, {}
            else:
                print(f"❌ FAILED - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ FAILED - Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ FAILED - Connection error")
            return False, {}
        except Exception as e:
            print(f"❌ FAILED - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root endpoint"""
        return self.run_test(
            "Root Endpoint",
            "GET",
            "",
            200
        )

    def test_health_check(self):
        """Test health check endpoint"""
        return self.run_test(
            "Health Check",
            "GET",
            "api/health",
            200
        )

    def test_portfolio_endpoint(self):
        """Test portfolio endpoint"""
        success, response = self.run_test(
            "Portfolio Endpoint",
            "GET",
            "api/portfolio",
            200
        )
        if success and 'portfolio' in response:
            print(f"   Found {len(response['portfolio'])} portfolio items")
        return success, response

    def test_services_endpoint(self):
        """Test services endpoint"""
        success, response = self.run_test(
            "Services Endpoint",
            "GET",
            "api/services",
            200
        )
        if success and 'services' in response and 'plans' in response['services']:
            print(f"   Found {len(response['services']['plans'])} service plans")
        return success, response

    def test_contact_form_valid(self):
        """Test contact form with valid data"""
        contact_data = {
            "name": "João Silva",
            "email": "joao@teste.com",
            "subject": "Interesse no Plano Intermediário",
            "message": "Gostaria de mais informações sobre desenvolvimento de sistema de agendamento"
        }
        
        success, response = self.run_test(
            "Contact Form - Valid Data",
            "POST",
            "api/contact",
            200,
            data=contact_data
        )
        
        if success and 'contact_id' in response:
            self.contact_id = response['contact_id']
            print(f"   Contact ID: {self.contact_id}")
        
        return success, response

    def test_contact_form_invalid_email(self):
        """Test contact form with invalid email"""
        contact_data = {
            "name": "Test User",
            "email": "invalid-email",
            "subject": "Test Subject",
            "message": "Test message"
        }
        
        return self.run_test(
            "Contact Form - Invalid Email",
            "POST",
            "api/contact",
            422  # FastAPI validation error
        )

    def test_contact_form_missing_fields(self):
        """Test contact form with missing required fields"""
        contact_data = {
            "name": "Test User",
            # missing email, subject, message
        }
        
        return self.run_test(
            "Contact Form - Missing Fields",
            "POST",
            "api/contact",
            422  # FastAPI validation error
        )

    def test_get_contacts(self):
        """Test get all contacts endpoint"""
        success, response = self.run_test(
            "Get All Contacts",
            "GET",
            "api/contacts",
            200
        )
        
        if success and 'contacts' in response:
            print(f"   Total contacts: {response.get('total', 0)}")
            if self.contact_id:
                # Check if our test contact is in the list
                found_contact = any(c.get('id') == self.contact_id for c in response['contacts'])
                if found_contact:
                    print(f"   ✅ Test contact found in storage")
                else:
                    print(f"   ⚠️  Test contact not found in storage")
        
        return success, response

    def test_stats_endpoint(self):
        """Test stats endpoint"""
        success, response = self.run_test(
            "Stats Endpoint",
            "GET",
            "api/stats",
            200
        )
        
        if success:
            print(f"   Total contacts: {response.get('total_contacts', 0)}")
            print(f"   Status breakdown: {response.get('status_breakdown', {})}")
        
        return success, response

    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 60)
        print("🚀 ZENTECH BACKEND API TESTING SUITE")
        print("=" * 60)
        print(f"Testing backend at: {self.base_url}")
        print(f"Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        
        # Test basic endpoints
        print("\n📋 BASIC ENDPOINTS")
        self.test_root_endpoint()
        self.test_health_check()
        
        # Test data endpoints
        print("\n📊 DATA ENDPOINTS")
        self.test_portfolio_endpoint()
        self.test_services_endpoint()
        
        # Test contact form functionality
        print("\n📝 CONTACT FORM TESTING")
        self.test_contact_form_valid()
        self.test_contact_form_invalid_email()
        self.test_contact_form_missing_fields()
        
        # Test contact storage
        print("\n💾 CONTACT STORAGE TESTING")
        self.test_get_contacts()
        self.test_stats_endpoint()
        
        # Print final results
        print("\n" + "=" * 60)
        print("📊 FINAL RESULTS")
        print("=" * 60)
        print(f"Tests run: {self.tests_run}")
        print(f"Tests passed: {self.tests_passed}")
        print(f"Tests failed: {self.tests_run - self.tests_passed}")
        print(f"Success rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 ALL TESTS PASSED!")
            return 0
        else:
            print("⚠️  SOME TESTS FAILED!")
            return 1

def main():
    """Main function"""
    tester = ZentechAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())