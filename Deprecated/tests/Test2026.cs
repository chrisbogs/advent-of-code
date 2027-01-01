using AdventOfCodeShared.Logic;
using System;
using Xunit;

namespace Tests
{
    public class Test2026
    {
        [Fact]
        public void Day1StartsAtZero()
        {
            Assert.Equal(0, TwentyTwentySix.Day1Part1(Array.Empty<string>()));
            Assert.Equal(0, TwentyTwentySix.Day1Part2(Array.Empty<string>()));
        }
    }
}
