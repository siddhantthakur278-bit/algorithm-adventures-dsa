class Solution:
    def solve(self, nums: list) -> int:
        nums.sort()
        r=len(nums)-1
        for i in range(1,r+1):
            if nums[i-1]==nums[i]:
                   return 1
        return 0
