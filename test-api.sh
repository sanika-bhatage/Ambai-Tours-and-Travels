#!/bin/bash
# 🧪 Test Script for Ambai Travel Platform

echo "🚀 Ambai Travel Platform - Integration Test"
echo "==========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test counter
PASSED=0
FAILED=0

# Function to test endpoint
test_endpoint() {
  local method=$1
  local url=$2
  local data=$3
  local expected_status=$4
  local description=$5

  echo -n "Testing: $description ... "
  
  if [ "$method" = "GET" ]; then
    response=$(curl -s -w "\n%{http_code}" "$url")
  else
    response=$(curl -s -w "\n%{http_code}" -X "$method" "$url" \
      -H "Content-Type: application/json" \
      -d "$data")
  fi
  
  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | head -n-1)
  
  if [[ "$http_code" == "$expected_status"* ]]; then
    echo -e "${GREEN}✓ PASS${NC} (HTTP $http_code)"
    ((PASSED++))
  else
    echo -e "${RED}✗ FAIL${NC} (Expected $expected_status, got $http_code)"
    echo "  Response: $body"
    ((FAILED++))
  fi
}

echo "📝 Testing API Endpoints..."
echo ""

# Test Health Check
test_endpoint "GET" "http://localhost:5000/api/health" "" "200" "Health Check"

# Test Get Packages
test_endpoint "GET" "http://localhost:5000/api/packages" "" "200" "Get Packages"

# Test Get Destinations
test_endpoint "GET" "http://localhost:5000/api/destinations" "" "200" "Get Destinations"

# Test Chat
test_endpoint "POST" "http://localhost:5000/api/chat" '{"message":"Hello"}' "200" "Chat Endpoint"

# Test Invalid Registration (missing email)
test_endpoint "POST" "http://localhost:5000/api/auth/register" \
  '{"name":"Test","password":"123456"}' "400" "Invalid Registration (missing email)"

echo ""
echo "📊 Test Results"
echo "=============="
echo -e "Passed: ${GREEN}$PASSED${NC}"
echo -e "Failed: ${RED}$FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
  echo -e "${GREEN}✅ All tests passed!${NC}"
  exit 0
else
  echo -e "${RED}❌ Some tests failed!${NC}"
  exit 1
fi
