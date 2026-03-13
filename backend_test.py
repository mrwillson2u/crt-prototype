import requests
import sys
from datetime import datetime
import json

class CRTBackendTester:
    def __init__(self, base_url="https://crt-screen.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.results = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            result = {
                "test_name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_time": response.elapsed.total_seconds(),
                "url": url
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response_data"] = response.json()
                except:
                    result["response_data"] = response.text[:200]
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                result["error"] = response.text[:500]

            self.results.append(result)
            return success, response.json() if response.status_code < 400 else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "error": str(e),
                "url": url
            }
            self.results.append(result)
            return False, {}

    def test_health_check(self):
        """Test backend health check endpoint"""
        success, response = self.run_test(
            "Backend Health Check",
            "GET",
            "api/",
            200
        )
        return success

    def test_status_endpoints(self):
        """Test status CRUD operations"""
        # Test GET empty status
        success1, _ = self.run_test(
            "Get Empty Status List",
            "GET",
            "api/status",
            200
        )

        # Test POST create status
        test_status_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        success2, response = self.run_test(
            "Create Status Check",
            "POST",
            "api/status",
            200,
            data=test_status_data
        )

        # Test GET status list (should now have one entry)
        success3, _ = self.run_test(
            "Get Status List After Create",
            "GET",
            "api/status",
            200
        )

        return success1 and success2 and success3

def main():
    print("🚀 Starting CRT Backend API Testing...")
    print("=" * 50)
    
    # Setup tester
    tester = CRTBackendTester()
    
    # Run core tests
    print("\n📡 Testing Core Backend Health...")
    health_success = tester.test_health_check()
    
    print("\n📊 Testing Status Endpoints...")
    status_success = tester.test_status_endpoints()
    
    # Print detailed results
    print(f"\n{'='*50}")
    print("📋 DETAILED TEST RESULTS:")
    print(f"{'='*50}")
    
    for result in tester.results:
        status_icon = "✅" if result["success"] else "❌"
        print(f"{status_icon} {result['test_name']}")
        print(f"   Method: {result['method']} | Endpoint: {result['endpoint']}")
        print(f"   Expected: {result['expected_status']} | Actual: {result['actual_status']}")
        if 'response_time' in result:
            print(f"   Response Time: {result['response_time']:.3f}s")
        if 'error' in result:
            print(f"   Error: {result['error']}")
        print()

    # Final summary
    print(f"{'='*50}")
    print(f"📊 FINAL RESULTS: {tester.tests_passed}/{tester.tests_run} tests passed")
    print(f"🎯 Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    print(f"{'='*50}")

    # Determine overall success
    overall_success = tester.tests_passed == tester.tests_run
    print(f"🏁 Overall Status: {'SUCCESS' if overall_success else 'FAILED'}")
    
    return 0 if overall_success else 1

if __name__ == "__main__":
    exit_code = main()
    print(f"\nExiting with code: {exit_code}")
    sys.exit(exit_code)